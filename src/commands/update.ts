import { Command } from 'commander'
import { z } from 'zod'
import { buildOdooUpdateCommand, runOdooUpdate } from '../lib/run-odoo.js'
const updateOptionsSchema = z.object({
  db: z.string().min(1, 'Database name is required.'),
  stopAfterInit: z.boolean().default(true),
  dryRun: z.boolean().default(false),
  container: z.string().optional(),
  noHttp: z.boolean().default(true),
})

type UpdateOptions = z.infer<typeof updateOptionsSchema>

function parseModuleList(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

async function handleUpdate(
  modulesArg: string,
  options: UpdateOptions,
): Promise<void> {
  const parsed = updateOptionsSchema.parse(options)
  const modules = parseModuleList(modulesArg)

  if (modules.length === 0) {
    throw new Error('At least one module must be provided.')
  }

  const command = buildOdooUpdateCommand({
    modules,
    db: parsed.db,
    stopAfterInit: parsed.stopAfterInit,
    container: parsed.container,
    noHttp: parsed.noHttp,
  })

  if (parsed.dryRun) {
    console.log(command.printableCommand)
    console.log(
      'docker exec -it odoo odoo -d dev -u ts_sale_tier_validation --stop-after-init --no-http',
    )
    return
  }

  await runOdooUpdate(command)
}

export function registerUpdateCommand(program: Command): void {
  program
    .command('update')
    .description(
      'Update one or more Odoo modules with -u and stop after initialization.',
    )
    .argument('<modules>', 'Module name or comma-separated module list.')
    .requiredOption('-d, --db <name>', 'Target Odoo database name.')
    .option(
      '-c, --container <name>',
      'Docker container name. If omitted, Odex will try to use a container named "odoo".',
    )
    .option(
      '--dry-run',
      'Print the generated Odoo command without executing it.',
    )
    .option('--no-http', 'Do not include --http.')
    .option('--no-stop-after-init', 'Do not include --stop-after-init.')
    .action(async (modules: string, options: UpdateOptions) => {
      await handleUpdate(modules, options)
    })
}
