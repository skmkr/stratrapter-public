default:
  @just -l

# ネットワークを存在しなければ作成する
create-network:
	@docker network inspect stratorapter_dev_network > /dev/null 2>&1 && echo "Network already exists." || docker network create --driver bridge --subnet 172.20.0.0/16 stratorapter_dev_network

# mapserverの起動
map-up:
  @docker compose -f .devcontainers-composes/base-compose.yml -f .devcontainers-composes/mapserver/docker-compose.yml config
  @docker compose -f .devcontainers-composes/base-compose.yml -f .devcontainers-composes/mapserver/docker-compose.yml up -d

# reverse proxy の起動
rproxy-up:
  @docker compose -f .devcontainers-composes/base-compose.yml -f .devcontainers-composes/rproxy/docker-compose.yml config
  @docker compose -f .devcontainers-composes/base-compose.yml -f .devcontainers-composes/rproxy/docker-compose.yml up -d

# reverse proxyの停止
rproxy-down:
    @docker compose -f .devcontainers-composes/base-compose.yml -f .devcontainers-composes/rproxy/docker-compose.yml down

  
# dnsmasqでのhosts読み込み
dns-reload:
  @docker kill -s HUP stratorapter_dnsmasq_dev

# stratorapter関連の全てのコンテナの停止
stop-allcontainer:
  @docker stop $(docker ps -q --filter "name=^/stratorapter")


copyopenapi:
  @cp StratoRapter-API/openapi.yaml StratoRapter/src/lib/api/

devFront:
  @code ./.devcontainers-composes/Front

devApi:
  @code ./.devcontainers-composes/API
  