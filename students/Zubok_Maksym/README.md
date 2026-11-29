DevOps-проєкт - Максим Зубок

Цей проєкт демонструє роботу базового DevOps-інструментарію з використанням Docker, GitHub Actions, Docker Hub, Terraform та Render.

Застосунок - це простий HTTP-сервер на Node.js, який працює всередині Docker-контейнера.

замість AWS EC2 використовується Render.

Структура проєкту

Zubok_Maksym/
    src/
        server.js
    infra/
        main.tf
        variables.tf
        .gitignore
        .terraform.lock.hcl
    Dockerfile
    .dockerignore
    .gitignore
    README.md


Використані технології

Node.js
Docker
Git і GitHub
GitHub Actions
Docker Hub
Terraform
Render

Локальний запуск

Створення Docker-образу:


docker build -t devops-project:1.0 ./students/Zubok_Maksym


Запуск контейнера:
docker run -d --name devops-project -p 3000:3000 devops-project:1.0

Відкрити застосунок у браузері:

http://localhost:3000

Перевірка стану застосунку:

http://localhost:3000/health

Зупинка та видалення контейнера:

docker stop devops-project
docker rm devops-project


CI/CD — автоматизація процесу

GitHub Actions автоматично запускає процес після надсилання змін до гілки `main`.


Для роботи автоматизації в налаштуваннях GitHub додані секрети:

DOCKER_USERNAME
DOCKER_TOKEN
RENDER_DEPLOY_HOOK

Render збирає застосунок безпосередньо з GitHub-репозиторію, використовуючи налаштовані Dockerfile та контекст збірки.

Застосунок розміщений на платформі Render за посиланням

https://ci-cd-render-bfep.onrender.com

Перевірка стану застосунку

https://ci-cd-render-bfep.onrender.com/health


Максим Зубок