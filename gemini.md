# Documentação de Alterações - 3D Print Site

Este documento registra as decisões de arquitetura e as modificações realizadas no projeto institucional.

## 1. Revisão Inicial e Configuração
- **Status do Projeto:** Verificado como uma aplicação React utilizando Vite. As dependências estavam instaladas e o comando de build (`npm run build`) foi executado com sucesso.
- **Melhoria no package.json:** Adicionado o script `"dev": "vite"` para facilitar a execução local (`npm run dev`).

## 2. Decisão de Arquitetura e Hospedagem
- **Site Institucional (Este projeto):** Mantido em **React**. Será a vitrine principal (focado em design premium e altíssima velocidade), hospedado de forma gratuita (ex: Vercel, Netlify).
- **Subdomínio Loja:** A ser criado na plataforma **Yampi**, focado 100% em conversão e checkout.
- **Subdomínio/Pasta Blog:** A ser criado em **WordPress** (hospedado na Hostinger), focado em ranqueamento orgânico (SEO) e produção de conteúdo.

## 3. Refatoração da Seção de Orçamentos (Antigo Upload)
Para facilitar o contato e remover a barreira técnica do cliente ter que fazer upload de arquivos complexos pelo navegador, a seção de envio foi simplificada:
- **Remoção de Upload:** A área de "arrastar e soltar" arquivos foi removida.
- **Novos Campos Adicionados:**
  - Nome
  - Tipo de objeto a ser impresso
  - Cor Primária
  - Cor Secundária (Opcional)
  - Informações Adicionais (Textarea)
- **Integração com WhatsApp:** O formulário agora monta uma mensagem formatada com os dados preenchidos e redireciona o cliente para o WhatsApp do responsável (`+55 11 993640426`), instruindo o cliente a anexar imagens, referências ou arquivos `.stl` diretamente na conversa.
- **Ajustes de UI:** O menu superior e os identificadores (`id`) foram renomeados de "Upload" para "Orçamento" (`#orcamento`).
