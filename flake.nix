{
  description = "Development shell with Node.js 24 LTS and pnpm";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";
  };

  outputs = { self, nixpkgs }:
    let
      system = "x86_64-linux"; # Change for your system, e.g. aarch64-darwin
      pkgs = import nixpkgs { inherit system; };
    in {
      devShells.${system}.default = pkgs.mkShell {
        packages = with pkgs; [
          nodejs_24
          pnpm
        ];

        shellHook = ''
          echo "> Node.js: $(node --version)"
          echo "> pnpm: $(pnpm --version)"
          echo "> Shell ready"
        '';
      };
    };
}
