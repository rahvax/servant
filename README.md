# 💎 Servant

Bot de moderação e gestão focado no servidor da Alfheim, com o intuito de oferecer moderação e comandos de administração para o servidor.

## Sobre o servidor

Somos uma comunidade aberta com foco em interação social e grande entusiasmo por tecnologia. Não somos tão sérios, e gostamos de brincar e jogar bastante. Somos bem abertos a conversas e membros novos.

[Alfheim](https://discord.gg/alfh)

## Como usar?

Primeiramente, clone o projeto e entre em seu diretório:

```shell
$ git clone https://github.com/Alfhgp/servant
$ cd servant/
```

<details>

<summary>Se você utiliza Nix, devenv e direnv...</summary>

Para instalar todos os programas necessários, você pode simplesmente rodar:

```shell
$ direnv allow
```

</details>

Depois, instale as dependências:

```shell
$ npm i
```

Então, copie o arquivo `.env.example` para `.env`:

```shell
$ cp .env.example .env
```

E preencha as variáveis de ambiente que estão dentro do arquivo:

```
BOT_TOKEN=<token do seu bot>
BOT_ID=<id do seu bot>
GUILD_ID=<id do servidor>
OWNERS_ID=<id do dono 1>,<id do dono 2>
```

Agora, para rodar o bot, basta utilizar o seguinte comando:

```shell
$ npm run build:start
```
