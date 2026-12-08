import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as p from '@clack/prompts';
import pc from 'picocolors';

type Runtime = 'node' | 'bun';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templatesDir = path.resolve(__dirname, '../templates');

function copyDir(src: string, dest: string): void {
  fs.mkdirSync(dest, { recursive: true });

  for (const file of fs.readdirSync(src)) {
    const srcFile = path.resolve(src, file);
    const destFile = path.resolve(dest, file === '_gitignore' ? '.gitignore' : file);
    const stat = fs.statSync(srcFile);

    if (stat.isDirectory()) {
      copyDir(srcFile, destFile);
    } else {
      fs.copyFileSync(srcFile, destFile);
    }
  }
}

async function main(): Promise<void> {
  p.intro(pc.bgCyan(pc.black(' create-fastact ')));

  const argProjectName = process.argv[2]?.trim();

  const project = await p.group(
    {
      name: () =>
        argProjectName
          ? Promise.resolve(argProjectName)
          : p.text({
              message: 'What would you like to name your project?',
              placeholder: 'fastact-app',
              initialValue: 'fastact-app',
              validate: (value) => {
                const projectName = value?.trim();
                if (!projectName) {
                  return 'Please enter a project name';
                }
                if (fs.existsSync(projectName) && fs.readdirSync(projectName).length > 0) {
                  return `Directory "${projectName}" already exists and is not empty`;
                }
              },
            }),
      runtime: () =>
        p.select<Runtime>({
          message: 'Select the target runtime:',
          options: [
            {
              value: 'node',
              label: 'Node.js',
              hint: 'tsx for development, tsc for builds',
            },
            {
              value: 'bun',
              label: 'Bun',
              hint: 'Run TypeScript directly with Bun',
            },
          ],
        }),
    },
    {
      onCancel: () => {
        p.cancel('Project creation cancelled.');
        process.exit(0);
      },
    },
  );

  const targetDir = path.resolve(process.cwd(), project.name);

  if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
    p.cancel(`Directory "${project.name}" already exists and is not empty.`);
    process.exit(1);
  }

  const s = p.spinner();
  s.start('Generating project structure...');

  // 1. Копируем базовые файлы (src/main.ts, src/core/core.module.ts, tsconfig.json, .gitignore)
  copyDir(path.join(templatesDir, 'base'), targetDir);

  // 2. Подставляем package.json под выбранный рантайм и обновляем name
  const runtimePkgPath = path.join(templatesDir, project.runtime, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(runtimePkgPath, 'utf-8')) as Record<string, unknown>;
  pkg.name = path.basename(targetDir);

  fs.writeFileSync(path.join(targetDir, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');

  s.stop('Project successfully created!');

  const installCmd = project.runtime === 'bun' ? 'bun install' : 'npm install';
  const devCmd = project.runtime === 'bun' ? 'bun run dev' : 'npm run dev';

  p.note(`cd ${project.name}\n${installCmd}\n${devCmd}`, 'Next steps');

  p.outro(pc.green(`Done! Happy ${pc.strikethrough('fucking')} coding with FastAct 🚀`));
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
