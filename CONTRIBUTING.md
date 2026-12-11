# Guia de contribuição

Obrigado pelo seu interesse em contribuir para o nosso projeto!

## Como contribuir?

Existem várias formas de contribuir para o projeto. As principais são:

1. **Abrindo uma issue:** você pode sugerir a implementação de uma nova feature, comando, reportar um bug ou melhorar algo;
2. **Adicionar contexto:** você pode providenciar contexto adicional a alguma issue existente para ajudar a resolvê-las;
3. **Resolver issues:** você pode abrir um pull request que resolve uma issue.

### Use issues

Nós utilizamos as issues para planejar as coisas que devem ser feitas. Antes de criar um pull request que adiciona novas features, melhora algo ou resolve algum bug, por favor, crie uma issue e providencie detalhes.

### Como usar issues

1. Vá para a aba de [issues](https://github.com/Alfhgp/servant/issues);
2. Clique no botão "Nova issue";
3. Selecione o modelo de issue de acordo com o que você quer contribuir;
4. Responda às questões e providencie mais detalhes;
5. Adicione um título na frente do placeholder.

### Convenções de commit

Convenções de commit e padrões que nós seguimos para esse projeto:

- **fix:** um commit que arruma um bug ou algo relacionado a código;
- **feat:** um commit que implementa uma nova feature;
- **chore:** um commit que muda algo que não afeta o código;
- **refactor:** um commit que refatora algum código;
- **ci:** um commit relacionado ao GitHub Actions ou CI;
- **docs:** um commit relacionado à documentação do projeto.

Exemplos:

```
feat(ban): implementando comando de ban (#45)
```

```
feat: implementando comando de kick (#46)
```

```
fix(ban): usuário não era verificado se podia ser banido ou não (#45)
```

Você pode adicionar mais contexto ao commit referenciando a issue (`(#45)`) no final da mensagem ou identificando o tipo de commit (`(ban)`) na frente do tipo de commit (`fix`, `feat`, `chore`, etc.).

### Use pull requests

Por favor, não commite direto na branch `master`. Crie um fork ou uma nova branch (se você for um contribuidor do projeto) e faça pull request das suas alterações para a branch `master`.

### Como usar pull requests

1. Vá para a aba de [pull requests](https://github.com/Alfhgp/servant/pulls);
2. Clique no botão "Novo pull request";
3. Providencie detalhes de acordo com o modelo;
4. Adicione um título ao seu pull request;
5. Adicione [@gabehellz](https://github.com/gabehellz) como reviewer do pull request.
