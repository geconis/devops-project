terraform {
  required_version = ">= 1.5.0"

  required_providers {
    render = {
      source  = "render-oss/render"
      version = "~> 1.9.1"
    }
  }
}

provider "render" {
  api_key = var.render_api_key
}

resource "render_web_service" "app" {
  name   = "ci-cd-render"
  environment_id = "evm-dbqa70e7bikc73de3jgg"
  plan = "0.5c-512mb"
  region = "oregon"

  start_command     = "node server.js"
  health_check_path = "/health"

  runtime_source = {
    docker = {
      repo_url       = "https://github.com/geconis/devops-project"
      branch         = "main"
      dockerfile_path = "students/Zubok_Maksym/Dockerfile"
      context         = "students/Zubok_Maksym"
      auto_deploy     = false
    }
  }

  disk = {
    name       = "disk"
    size_gb    = 1
    mount_path = "/opt/render/project/src/deploy"
  }
}