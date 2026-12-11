VISIT SITE — LOCALIZAÇÃO APROXIMADA POR IP

FUNCIONAMENTO
1. A página informa que o IP será usado para estimar a localização e que os dados serão enviados ao responsável.
2. Ao clicar em Visit Site, o navegador envia uma requisição ao servidor.
3. O servidor estima cidade/região/país a partir do IP público usando ipapi.co.
4. O resultado é enviado para anonymous472749@gmail.com.
5. A página mostra o erro 404 simulado.

LIMITAÇÕES
- Não usa GPS nem solicita permissão de localização do navegador.
- Localização por IP é aproximada e pode apontar a cidade do provedor, uma VPN ou a saída da rede.
- Não fornece a posição exata/endereço residencial.
- Em localhost, IP privado não permite estimativa útil.
- A função exige hospedagem com Node.js, HTTPS e acesso externo ao serviço ipapi.co.

CONFIGURAÇÃO
1. Instale Node.js 18 ou superior.
2. Na pasta do projeto, execute: npm install
3. Copie .env.example para .env e preencha os dados SMTP do seu provedor.
4. Execute: npm start
5. Abra http://localhost:3000

PUBLICAÇÃO
Publique como aplicação Node.js (não como hospedagem estática simples), configure as variáveis SMTP no painel do host e habilite HTTPS.
Não envie o arquivo .env ao repositório nem compartilhe credenciais SMTP.
