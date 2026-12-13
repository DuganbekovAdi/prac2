# Покупка билетов — Playwright E2E

Практическая работа №2. Исходный сайт из урока 1 не был приложен, поэтому форма создана заново по требованиям PDF. Если преподаватель требует использовать исходный сайт, перенесите tests/ и .github/workflows/e2e.yml в него и проверьте тексты ошибок и локаторы.

## Установка (Windows PowerShell)

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install pytest-playwright
python -m playwright install chromium
```

Если PowerShell не разрешает активацию, выполните `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` и повторите активацию. Или используйте терминал Command Prompt: `.venv\Scripts\activate.bat`.

## Playwright Inspector

В первом терминале: `python -m http.server 8000`.
Во втором активируйте .venv и выполните `playwright codegen http://localhost:8000`.
Проверьте локаторы, затем закройте инспектор. Сервер для самих тестов не нужен.

## Тесты

```powershell
pytest --headed --slowmo 700
pytest -v
```

Проверки: обычные билеты 3000 тг., VIP 6000 тг., пустое имя, отрицательное и нулевое количество. Ожидается 4 passed.

## GitHub

Если репозиторий уже существует, используйте его. Для нового репозитория сначала создайте пустой репозиторий на GitHub, затем выполните в папке проекта (замените URL):

```sh
git init
git branch -M main
git add index.html style.css script.js .gitignore README.md
git commit -m "Initial ticket website"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

Далее:

```sh
git checkout -b feat/playwright-e2e
git add tests/ .github/workflows/e2e.yml
git commit -m "test: add playwright e2e tests and ci workflow"
git push -u origin feat/playwright-e2e
```

Откройте Pull Request в main, проверьте Actions, после успешного запуска нажмите Merge pull request. Отправьте преподавателю ссылку на репозиторий.
