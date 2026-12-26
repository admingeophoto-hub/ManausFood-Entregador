MANAUSFOOD ENTREGADOR — PROJETO ANDROID PARA CODEMAGIC

O arquivo www/index.html foi mantido exatamente como estava no projeto recebido.
Nenhuma função, regra de negócio, tela ou integração do HTML foi alterada.

COMPILAÇÃO NA NUVEM (CODEMAGIC)
1. Extraia este ZIP.
2. Envie o conteúdo da pasta ManausFoodEntregadorAPK para um repositório GitHub.
   O arquivo codemagic.yaml deve ficar na raiz do repositório, ao lado de package.json.
3. Entre em https://codemagic.io/ e conecte sua conta GitHub.
4. Adicione o repositório ManausFood Entregador.
5. Selecione o workflow "ManausFood Entregador - APK Android".
6. Clique em Start new build.
7. Ao terminar, baixe o artefato app-debug.apk.

O workflow instala as dependências, gera a pasta Android pelo Capacitor,
aplica as permissões declaradas, sincroniza os plugins e compila o APK de teste.
Não é necessário instalar Android Studio no computador local.

COMPILAÇÃO LOCAL (OPCIONAL)
Requisitos: Node.js 20+, Java 17 e Android SDK.
1. npm install
2. npx cap add android
3. npm run android:prepare
4. npx cap sync android
5. npm run android:prepare
6. cd android && ./gradlew assembleDebug
APK: android/app/build/outputs/apk/debug/app-debug.apk

PERMISSÕES
O projeto declara permissões de notificações, localização precisa/aproximada,
localização em segundo plano, serviço de primeiro plano para localização e
manutenção do processo. O Android pode exigir que a permissão de localização
"Permitir o tempo todo" seja concedida separadamente nas configurações do aparelho.

IMPORTANTE SOBRE NOTIFICAÇÕES
O som permanece o padrão do Android. O arquivo não configura ainda som personalizado.
Notificações de eventos enquanto o app está fechado exigem envio remoto pelo backend
(FCM); a verificação periódica em JavaScript não garante entrega com o processo encerrado.

IMPORTANTE SOBRE GPS
O HTML original já chama BackgroundGeolocation.addWatcher durante entregas em rota.
O plugin nativo está listado nas dependências. O comportamento em segundo plano deve
ser validado em aparelho Android real, com as permissões concedidas. Fabricantes podem
aplicar restrições adicionais de bateria.

O APK produzido por este workflow é um APK DEBUG para teste, não uma versão de loja
assinada para publicação.
