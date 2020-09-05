# Important

Please run `npm run before-commit` before every commit.

# Prettier

We use **Prettier** to format code

You have two options:

1. Install https://plugins.jetbrains.com/plugin/10456-prettier

   [![](https://uc681c900061aeba143b6bd0300c.previews.dropboxusercontent.com/p/thumb/AA2t3VDJjQ_e5WcikpOIJNXsDNl1GbwJAKo5oPaGf8xhwu0q65CtAYdCkCqhdKyHDzpYVfvSwQj0wbc411yXjCibNbESLj_onBOSnV5HwBtOHNfnaReL_vet2Y6-MU-SADLVxyKkgFBNn7gpHcA5X-QxmuWIVZmoDyFiRB_pCMYsJc9grUv76Jc5fBRF9O5lR-R5uV-xHUAM4RBeuquMgfUNrIB1gwOS6zvAXbc3mN9QjAdhL-pZwT7gHTPb1-2j52gqgq9NyAFi9HcgCRRAX43a_lBmR5bSaw-joFcVq9v42V__3Bf-hEqClTCy-xbH93O68QqsbygLEeTSggT-FkJrFDtNuaJtAiQ5N0T7VEGyGOPVKxtT53-JqS5x-_SLsCB_qMWOZ9cnjhn_6dnFpm6AZd3CgppyLoPWP6E1UGQOcKGHsc9MecPsksY4vM9CW6iNL07hteCmfEn9i9DW-kSECW-oLiCP63ffaCKnd3EbYA/p.png?fv_content=true&size_mode=5)]()

   & check "Run on save for files".

2. Run `npm run fix-syntax`

# Node version

Node version used: v13.10.1

# To start project

```bash
nodeenv nenv
source nenv/bin/activate
npm install expo-cli --global
expo start
```

# Svg images

To make the best effect of SVG image:

- we download svg image from an external source (it's possible to convert it into component but quality)
- to make the best of it we use https://svg2jsx.com/ where we change it into JSX file which we then convert into
  component
