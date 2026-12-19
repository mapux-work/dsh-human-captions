# Выпуск новых версий

Пакет публикуется в npm как [`dsh-human-captions`](https://www.npmjs.com/package/dsh-human-captions). Версия следует [SemVer](https://semver.org/lang/ru/): `MAJOR` — несовместимые изменения, `MINOR` — новые подписи или возможности, `PATCH` — исправления и уточнения слов.

## Обычный релиз

1. Внесите изменения в `captions.json` (или код), затем выполните:

   ```powershell
   npm run build
   npm run check
   ```

2. Выберите новую версию по SemVer и обновите `version` в `package.json`. В `CHANGELOG.md` перенесите нужные пункты из `[Unreleased]` в новый раздел с датой.
3. Закоммитьте изменения и создайте тег с префиксом `v`:

   ```powershell
   git add .
   git commit -m "release: v1.1.0"
   git tag -a v1.1.0 -m "v1.1.0"
   git push origin main --follow-tags
   ```

4. На GitHub откройте **Releases → Draft a new release**, выберите тег `v1.1.0`, опубликуйте описание из changelog и нажмите **Publish release**.
5. Workflow [`publish.yml`](.github/workflows/publish.yml) проверит соответствие тега версии в `package.json`, запустит проверки и опубликует пакет в npm с provenance. Workflow можно запустить вручную через **Actions → Publish to npm → Run workflow**, но версия в npm должна быть новой.

## Права и секреты

Будущие релизы используют **npm Trusted Publishing** через GitHub Actions OIDC: в настройках пакета на npmjs.com указывается владелец `mapux-work`, репозиторий `dsh-human-captions`, workflow `publish.yml`. Долгоживущий токен npm в GitHub не хранится. Для первого выпуска использовалась одноразовая авторизация владельца аккаунта.

Права workflow:

- `contents: read` — прочитать репозиторий;
- `id-token: write` — получить короткоживущий OIDC-токен для npm.

## Что проверить после публикации

- Страница `https://www.npmjs.com/package/dsh-human-captions` открывается и показывает актуальную версию.
- В разделе версии на npm есть значок provenance со ссылкой на публичный репозиторий и коммит.
- `npm view dsh-human-captions version dist-tags` показывает ожидаемую версию и тег `latest`.
- `npm pack dsh-human-captions@<версия> --dry-run` содержит только файлы плагина, README, LICENSE и метаданные.

## Откат

Опубликованные версии npm не перезаписывают. При ошибке выпустите исправление следующим patch-номером. При необходимости крайнюю версию можно пометить deprecated: `npm deprecate dsh-human-captions@<версия> "Причина"`. Не удаляйте версию, если её уже кто-то мог установить.

## Локальная установка из репозитория

Наш установленный в DSH плагин продолжает ссылаться на локальную папку `plugin` и не зависит от публикации. Публичный пакет живёт в `github/dsh-human-captions`; изменения формулировок для пользователей npm вносите именно туда, затем синхронизируйте локальную установку при необходимости.
