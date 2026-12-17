// Same rule as the server and teacher portal (langyspace-teacher functions/tooling/architecture/
// function-length.mjs): a function may have at most 300 lines, and the ones above it when the
// limit started may only shrink. Kept as a copy until the audits move to a shared package.
import {
  existsSync,
  readdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

export const functionLengthBaselinePath =
  'scripts/function-length-baseline.json'
export const functionLengthGenerateCommand =
  'node scripts/function-length.mjs --write'

export const functionLengthPolicy = {
  limitLines: 300,
  policy:
    'A runtime function may have at most 300 lines. Functions above it when the limit started are recorded with their current size and may only shrink.',
}

const isMeasuredFunction = (node) =>
  (ts.isFunctionDeclaration(node) ||
    ts.isFunctionExpression(node) ||
    ts.isArrowFunction(node) ||
    ts.isMethodDeclaration(node) ||
    ts.isConstructorDeclaration(node) ||
    ts.isGetAccessorDeclaration(node) ||
    ts.isSetAccessorDeclaration(node)) &&
  node.body !== undefined

const propertyName = (name, sourceFile) =>
  ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)
    ? name.text
    : `[${name.getText(sourceFile)}]`

const calleeName = (expression, sourceFile) => {
  if (ts.isIdentifier(expression)) return expression.text
  if (ts.isPropertyAccessExpression(expression)) return expression.name.text
  return expression.getText(sourceFile).replace(/\s+/g, ' ').slice(0, 40)
}

// One segment for each named construct between the file and the function, so the name stays
// stable when code moves inside the file. Callbacks are named by the call that receives them.
const segmentFor = (ancestor, child, sourceFile) => {
  if (ts.isClassDeclaration(ancestor) || ts.isClassExpression(ancestor)) {
    return ancestor.name?.text ?? 'class'
  }
  if (ts.isFunctionDeclaration(ancestor))
    return ancestor.name?.text ?? 'default'
  if (ts.isVariableDeclaration(ancestor)) {
    return ts.isIdentifier(ancestor.name) ? ancestor.name.text : 'destructured'
  }
  if (
    ts.isPropertyAssignment(ancestor) ||
    ts.isPropertyDeclaration(ancestor) ||
    ts.isMethodDeclaration(ancestor) ||
    ts.isGetAccessorDeclaration(ancestor) ||
    ts.isSetAccessorDeclaration(ancestor)
  ) {
    return propertyName(ancestor.name, sourceFile)
  }
  if (ts.isConstructorDeclaration(ancestor)) return 'constructor'
  if (
    isMeasuredFunction(child) &&
    (ts.isReturnStatement(ancestor) ||
      (ts.isArrowFunction(ancestor) && ancestor.body === child))
  ) {
    return 'returned'
  }
  if (ts.isExportAssignment(ancestor)) return 'default'
  if (ts.isCallExpression(ancestor) && ancestor.arguments.includes(child)) {
    return `${calleeName(ancestor.expression, sourceFile)}(${ancestor.arguments.indexOf(child)})`
  }
  return null
}

const qualifiedName = (node, sourceFile) => {
  const segments = []
  let child = node
  let ancestor = node
  while (ancestor && ancestor !== sourceFile) {
    const segment = segmentFor(ancestor, child, sourceFile)
    if (segment) segments.unshift(segment)
    child = ancestor
    ancestor = ancestor.parent
  }
  return segments.length > 0 ? segments.join('.') : 'anonymous'
}

export const measureFileFunctions = ({ content, file }) => {
  const sourceFile = ts.createSourceFile(
    file,
    content,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const measured = []
  const visit = (node) => {
    if (isMeasuredFunction(node)) {
      const start = sourceFile.getLineAndCharacterOfPosition(
        node.getStart(sourceFile),
      ).line
      const end = sourceFile.getLineAndCharacterOfPosition(node.getEnd()).line
      measured.push({
        file,
        lines: end - start + 1,
        name: qualifiedName(node, sourceFile),
      })
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  const seen = new Map()
  return measured.map((record) => {
    const count = (seen.get(record.name) ?? 0) + 1
    seen.set(record.name, count)
    return count === 1 ? record : { ...record, name: `${record.name}#${count}` }
  })
}

const compareRecords = (left, right) =>
  left.file.localeCompare(right.file) || left.name.localeCompare(right.name)

export const measureLongFunctions = ({
  files,
  limitLines = functionLengthPolicy.limitLines,
  readSource = (file) => readFileSync(file, 'utf8'),
  repoRoot,
}) =>
  files
    .flatMap((file) =>
      measureFileFunctions({
        content: readSource(path.join(repoRoot, file)),
        file,
      }),
    )
    .filter(({ lines }) => lines > limitLines)
    .sort(compareRecords)

export const createFunctionLengthBaseline = (functions) => ({
  schemaVersion: 1,
  limitLines: functionLengthPolicy.limitLines,
  policy: functionLengthPolicy.policy,
  functions: [...functions].sort(compareRecords),
})

const keyOf = ({ file, name }) => `${file}#${name}`

export const validateFunctionLengthBaseline = (baseline) => {
  if (!baseline || typeof baseline !== 'object' || Array.isArray(baseline)) {
    throw new Error('function_length_baseline_invalid')
  }
  if (baseline.schemaVersion !== 1)
    throw new Error('function_length_baseline_schema_invalid')
  if (
    baseline.limitLines !== functionLengthPolicy.limitLines ||
    baseline.policy !== functionLengthPolicy.policy
  ) {
    throw new Error('function_length_baseline_policy_mismatch')
  }
  if (!Array.isArray(baseline.functions))
    throw new Error('function_length_baseline_invalid')
  const keys = new Set()
  baseline.functions.forEach((record, index) => {
    const valid =
      record &&
      Object.keys(record).sort().join(',') === 'file,lines,name' &&
      typeof record.file === 'string' &&
      typeof record.name === 'string' &&
      Number.isInteger(record.lines) &&
      record.lines > functionLengthPolicy.limitLines
    if (!valid)
      throw new Error(`function_length_baseline_record_invalid:${index}`)
    if (keys.has(keyOf(record)))
      throw new Error(`function_length_baseline_duplicate:${keyOf(record)}`)
    keys.add(keyOf(record))
    if (
      index > 0 &&
      compareRecords(baseline.functions[index - 1], record) > 0
    ) {
      throw new Error('function_length_baseline_unsorted')
    }
  })
}

// Growth and new long functions fail with their own message. A function that shrank or left the
// list also fails until the baseline is regenerated, so the recorded ceiling always comes down.
export const compareFunctionLengthRatchet = ({
  baseline,
  current,
  generateCommand = functionLengthGenerateCommand,
}) => {
  validateFunctionLengthBaseline(baseline)
  const recorded = new Map(
    baseline.functions.map((record) => [keyOf(record), record]),
  )
  const stale = []
  for (const record of current) {
    const existing = recorded.get(keyOf(record))
    if (!existing) {
      throw new Error(
        `function_length_new_blocking_function:${record.file}:${record.name}:${record.lines}>${functionLengthPolicy.limitLines}`,
      )
    }
    if (record.lines > existing.lines) {
      throw new Error(
        `function_length_ceiling_exceeded:${record.file}:${record.name}:${record.lines}>${existing.lines}`,
      )
    }
    if (record.lines < existing.lines) stale.push(keyOf(record))
    recorded.delete(keyOf(record))
  }
  stale.push(...recorded.keys())
  if (stale.length > 0) {
    throw new Error(
      `function_length_baseline_stale:${stale.slice(0, 3).join(',')}${stale.length > 3 ? `,+${stale.length - 3}` : ''}; run ${generateCommand}`,
    )
  }
  return {
    limitLines: functionLengthPolicy.limitLines,
    tracked: baseline.functions.length,
  }
}

// The generator only lowers ceilings by default; adding or raising one has to be explicit, so the
// growth shows up in review instead of slipping in with a routine regeneration.
export const planFunctionLengthBaseline = ({
  acceptGrowth = false,
  baseline,
  current,
}) => {
  const recorded = new Map(
    (baseline?.functions ?? []).map((record) => [keyOf(record), record]),
  )
  const growth = current.filter((record) => {
    const existing = recorded.get(keyOf(record))
    return !existing || record.lines > existing.lines
  })
  if (growth.length > 0 && !acceptGrowth) {
    throw new Error(
      `function_length_growth_requires_acceptance:${growth.map(keyOf).join(',')}; split the function or rerun with --accept-growth`,
    )
  }
  return { baseline: createFunctionLengthBaseline(current), growth }
}

const excluded =
  /(\.(test|spec|stories)\.tsx?$)|(\/(__tests__|__mocks__|test|tests|fixtures)\/)|(\.d\.ts$)/

export const listSources = (repoRoot, directory = 'src') =>
  readdirSync(path.join(repoRoot, directory), { withFileTypes: true }).flatMap(
    (entry) => {
      const relative = `${directory}/${entry.name}`
      if (entry.isDirectory()) return listSources(repoRoot, relative)
      return /\.tsx?$/.test(entry.name) && !excluded.test(relative)
        ? [relative]
        : []
    },
  )

const parseArguments = (arguments_) => {
  const options = { acceptGrowth: false, repoRoot: process.cwd(), write: false }
  for (let index = 0; index < arguments_.length; index += 1) {
    const argument = arguments_[index]
    if (argument === '--write') options.write = true
    else if (argument === '--accept-growth') options.acceptGrowth = true
    else if (argument === '--repo-root')
      options.repoRoot = path.resolve(arguments_[++index])
    else throw new Error(`unsupported_argument:${argument}`)
  }
  return { ...options, repoRoot: realpathSync(options.repoRoot) }
}

export const run = (arguments_) => {
  const { acceptGrowth, repoRoot, write } = parseArguments(arguments_)
  const baselineFile = path.join(repoRoot, functionLengthBaselinePath)
  const baseline = existsSync(baselineFile)
    ? JSON.parse(readFileSync(baselineFile, 'utf8'))
    : null
  const current = measureLongFunctions({
    files: listSources(repoRoot).sort(),
    repoRoot,
  })
  if (!write)
    return {
      status: 'ok',
      ...compareFunctionLengthRatchet({ baseline, current }),
    }
  const plan = planFunctionLengthBaseline({ acceptGrowth, baseline, current })
  writeFileSync(baselineFile, `${JSON.stringify(plan.baseline, null, 2)}\n`)
  return { status: 'written', tracked: plan.baseline.functions.length }
}

const isMain =
  process.argv[1] &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1])
if (isMain) {
  try {
    process.stdout.write(`${JSON.stringify(run(process.argv.slice(2)))}\n`)
  } catch (error) {
    process.stderr.write(
      `${error instanceof Error ? error.message : String(error)}\n`,
    )
    process.exitCode = 1
  }
}
