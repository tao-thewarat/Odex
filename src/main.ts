#!/usr/bin/env node

import { Command } from 'commander'

import { registerUpdateCommand } from './commands/update.js'

const program = new Command()

program
  .name('odex')
  .description('Odoo developer CLI for addon scanning and update workflows.')
  .version('0.1.0')

registerUpdateCommand(program)

async function main(): Promise<void> {
  await program.parseAsync(process.argv)
}

main().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
