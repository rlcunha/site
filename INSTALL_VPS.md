# Documentação de Instalação - Deploy com Docker, Portainer e Traefik

## Pré-requisitos
- VPS com Docker e Docker Compose instalados
- Portainer e Traefik já configurados (Traefik deve estar gerenciando a rede `web`)
- Um domínio configurado para apontar para sua VPS

## Passos

### 1. Clone o repositório na VPS
```sh
git clone <URL_DO_SEU_REPOSITORIO>
cd site
```

### 2. Configure o domínio no `docker-compose.yml`
No arquivo `docker-compose.yml`, altere a linha:
```
- "traefik.http.routers.site.rule=Host(`seudominio.com`)"
```
Substitua `seudominio.com` pelo seu domínio real.


### 3. Build da imagem Docker
```sh
docker build -t site:latest .
```

### 4. Deploy com Docker Compose
```sh
docker compose up -d
```


### 5. Acesse o site
Abra o navegador e acesse: https://seudominio.com

---

## Estrutura dos arquivos principais
- `Dockerfile`: Cria a imagem da aplicação React e serve com Nginx
- `nginx.conf`: Configuração para SPA (React/Vite)
- `docker-compose.yml`: Orquestra o container e integra com Traefik

---

## Comandos úteis
- Subir/atualizar o site:
  ```sh
  docker build -t site:latest .
  docker compose up -d
  ```
- Parar o site:
  ```sh
  docker compose down
  ```
- Ver logs:
  ```sh
  docker compose logs -f
  ```

---

## Observações
- O Traefik precisa estar rodando e gerenciando a rede `web`.
- O Portainer pode ser usado para gerenciar os containers de forma visual.
- Certifique-se de que as portas 80 e 443 estão liberadas na VPS.
- O certificado SSL será gerado automaticamente pelo Traefik (Let’s Encrypt).

---

Se precisar de instruções para instalar Docker, Portainer ou Traefik, peça suporte!
