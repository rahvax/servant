{ pkgs, ... }:

{
  packages = with pkgs; [
    typescript-language-server
    vscode-json-languageserver
  ];

  dotenv.enable = true;
  
  languages.javascript = {
    enable = true;
    pnpm.enable = true;
  };

  git-hooks.hooks = {
    eslint = {
      enable = true;
      settings.extensions = "\\.ts$";
    };

    prettier = {
      enable = true;
      settings.configPath = toString ./.prettierrc.cjs;
    };
  };
}
