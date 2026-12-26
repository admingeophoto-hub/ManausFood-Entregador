MANAUSFOOD ENTREGADOR — APK ANDROID ATUALIZADO

O arquivo www/index.html contém a versão atualizada do aplicativo.

ALTERAÇÕES:
- Área segura Android: botões e navegação respeitam a área reservada aos controles do aparelho.
- Online/offline: a interface muda imediatamente ao tocar; a confirmação do servidor ocorre em seguida.
- Atualização de chamadas e corridas a cada 5 segundos quando o app está visível.
- Histórico de entregas concluídas e canceladas preservado no aparelho entre reinicializações.
- Indicador separado do total acumulado de entregas concluídas.
- Odômetro por GPS durante o percurso até o cliente, com persistência local por corrida.
- Média de ganhos por quilômetro calculada usando a distância útil total registrada.
- Refinamento visual mantendo a identidade ManausFood e as funções existentes.

COMO GERAR O APK NO CODEMAGIC:
1. Extraia este ZIP.
2. Envie o conteúdo da pasta para o repositório GitHub, mantendo codemagic.yaml na raiz.
3. No Codemagic, selecione o workflow "ManausFood Entregador - APK Android".
4. Clique em Start new build.
5. Baixe android/app/build/outputs/apk/debug/app-debug.apk nos artefatos.

O workflow usa Java 21 e mac_mini_m2, configuração compatível com o build que já foi concluído anteriormente.

OBSERVAÇÕES:
- O histórico e odômetro adicionados nesta versão ficam persistidos localmente no aparelho deste entregador. Para histórico sincronizado entre aparelhos, é necessária persistência no Supabase.
- Corridas concluídas antes desta atualização que já não existam no histórico do aparelho não podem ser reconstruídas pelo HTML.
- APK DEBUG para testes; publicação na Play Store exige assinatura de release.
