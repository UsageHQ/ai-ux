set shell := ["bash", "-cu"]

default:
    @just --list

install:
    bun install

dev:
    bun run dev

build:
    bun run build

start:
    bun run start

cf-build:
    bun run cf:build

cf-dev:
    bun run cf:dev

cf-deploy:
    bun run cf:deploy

clean:
    rm -rf .next .open-next .source node_modules
