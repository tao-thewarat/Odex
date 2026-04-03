import { execa } from 'execa'

export interface OdooUpdateCommandInput {
  modules: string[]
  db: string
  stopAfterInit: boolean
  container?: string
  noHttp: boolean
}

export interface OdooUpdateCommand {
  executable: string
  args: string[]
  printableCommand: string
}

export function buildOdooUpdateCommand({
  modules,
  db,
  stopAfterInit,
  container = 'odoo',
  noHttp,
}: OdooUpdateCommandInput): OdooUpdateCommand {
  const command: string = 'docker'
  const odooArgs: string[] = ['odoo', '-d', db, '-u', modules.join(',')]

  if (stopAfterInit) odooArgs.push('--stop-after-init')
  if (noHttp) odooArgs.push('--no-http')

  const args: string[] = ['exec', '-it', container, ...odooArgs]

  return {
    executable: command,
    args,
    printableCommand: joinPrintable(command, args),
  }
}

export async function runOdooUpdate(command: OdooUpdateCommand): Promise<void> {
  await execa(command.executable, command.args, {
    stdio: 'inherit',
  })
}

function joinPrintable(command: string, args: string[]): string {
  return [command, ...args].map(quoteArg).join(' ')
}

function quoteArg(value: string): string {
  if (value.length === 0) {
    return '""'
  }

  if (/[\s"'`$\\]/.test(value)) {
    return JSON.stringify(value)
  }

  return value
}
