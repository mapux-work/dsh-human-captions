/**
 * Русский по-человечески — locale-only captions for DeepSeek Harness.
 * Generated from captions.json by scripts/build.mjs. Do not edit client.js by hand.
 */
window.__ModuleLoader__.load({
  id: 'dsh-human-captions',
  factory() {
    const PACK = {
      "locale": {
        "id": "ru-human",
        "label": "Русский по-человечески",
        "fallback": "ru"
      },
      "namespaces": {
        "chat": {
          "message.think": "Думаю",
          "chat.deepDiving": "Обдумываю",
          "chat.deepDivingFor": "Разбираюсь… {duration}",
          "message.contextInjection": "Дополняю контекст",
          "message.contextRecall": "Вспоминаю",
          "message.systemPrompt": "Читаю инструкции",
          "message.systemPromptUpdate": "Учёл инструкции",
          "message.compaction": "Запомнил",
          "command.running": "Выполняю…",
          "command.done": "Готово",
          "row.running": "Выполняю"
        },
        "conversation": {
          "tool.activity.skills": "Вспоминаю",
          "tool.title.read": "Читаю",
          "tool.activity.read": "Читаю",
          "tool.title.readImage": "Смотрю",
          "tool.title.write": "Пишу",
          "tool.title.edit": "Правлю",
          "tool.title.applyPatch": "Правлю",
          "tool.activity.edit": "Правлю",
          "tool.title.grep": "Ищу",
          "tool.activity.search": "Ищу",
          "tool.title.glob": "Ищу",
          "tool.title.search": "Ищу",
          "tool.title.webSearch": "Ищу",
          "tool.title.webFetch": "Загружаю",
          "tool.activity.web": "Исследую",
          "tool.title.officeRender": "Показываю",
          "tool.activity.deliverables": "Показываю",
          "tool.title.pwsh": "Командую",
          "tool.title.bash": "Командую",
          "tool.activity.commands": "Командую",
          "tool.activity.computer": "Командую",
          "tool.activity.browser": "Командую",
          "tool.activity.questions": "Уточняю",
          "ask.rowTitle": "Уточняю",
          "tool.activity.tasks": "Планирую",
          "tool.title.inspect": "Проверяю",
          "tool.title.generic": "Вызываю",
          "tool.title.inspectPlugins": "Показываю",
          "tool.title.runCordis": "Запускаю",
          "tool.title.stopCordis": "Останавливаю",
          "tool.title.removeCordis": "Удаляю",
          "tool.activity.plugins": "Управляю",
          "tool.title.subagent": "Вызываю",
          "tool.title.subagentFork": "Вызываю",
          "tool.title.listAgents": "Показываю",
          "tool.title.sendMessage": "Сообщаю",
          "tool.title.interruptAgent": "Останавливаю",
          "tool.title.waitAgent": "Жду",
          "tool.title.spawnTeammate": "Приглашаю",
          "tool.title.createTeamTask": "Создаю",
          "tool.title.getTeamTask": "Смотрю",
          "tool.title.updateTeamTask": "Меняю",
          "tool.title.listTeamTasks": "Показываю",
          "tool.title.workflow": "Запускаю",
          "tool.activity.workflows": "Работаю",
          "tool.title.signalTerminal": "Передаю сигнал",
          "tool.title.lsp": "Ищу",
          "tool.title.hoverSymbol": "Показываю",
          "tool.title.findReferences": "Ищу",
          "tool.title.readJob": "Читаю результаты",
          "tool.title.listJobs": "Показываю задания",
          "tool.title.killJob": "Останавливаю",
          "detail.status.running": "В работе",
          "detail.status.completed": "Готово",
          "row.running": "В работе",
          "bash.running": "В работе",
          "terminal.running": "В работе",
          "details.running": "В работе…"
        },
        "job": {
          "status.running": "В работе",
          "status.stopping": "Останавливается",
          "status.completed": "Готово",
          "status.killed": "Отменено",
          "output.gap": "… ранний вывод потерян …",
          "output.error": "живой поток вывода прерван: {error}",
          "terminal.exitCode": "код выхода {code}",
          "terminal.running": "В работе",
          "terminal.done": "Готово",
          "terminal.expand": "Показать ещё {n} строк",
          "terminal.expandAria": "Показать ещё {n} скрытых строк вывода"
        },
        "skill": {
          "row.title": "Вспомнил",
          "row.running": "Вспоминаю"
        },
        "trajectory": {
          "column.think": "Думаю"
        }
      }
    };
    const LOCALE_ID = PACK.locale.id;

    function apply(ctx) {
      ctx.effect(() => {
        const disposers = [];
        try {
          disposers.push(ctx.locale.addLanguage(PACK.locale));
          for (const [namespace, dictionary] of Object.entries(PACK.namespaces)) {
            disposers.push(ctx.locale.register(namespace, LOCALE_ID, dictionary));
          }
        } catch (error) {
          for (const dispose of disposers.reverse()) dispose();
          throw error;
        }
        return () => {
          for (const dispose of disposers.reverse()) dispose();
        };
      }, 'human-captions: russian language pack');
    }

    return { inject: ['locale'], apply };
  },
});
