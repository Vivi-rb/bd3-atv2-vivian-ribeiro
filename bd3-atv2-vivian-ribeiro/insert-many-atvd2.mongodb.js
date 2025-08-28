const database = 'BD3-NoSQL-Produtos';

const collection = 'bd3-nosql-atv2';

use(database);

db['bd3-nosql-atv2'].insertMany(
    [
        {
            cod_produto: 1,
            nome_produto: "Teclado Mecânico Redragon",
            desc_produto: "Teclado gamer com switches blue e iluminação RGB",
            valor: 350.00
        },
        {
            cod_produto: 2,
            nome_produto: "Mouse Gamer Logitech G502",
            desc_produto: "Mouse com sensor de alta precisão e 11 botões programáveis",
            valor: 420.00
        },
        {
            cod_produto: 3,
            nome_produto: "Monitor LG 24 Full HD",
            desc_produto: "Monitor LED com resolução 1920x1080 e bordas finas",
            valor: 720.00
        },
        {
            cod_produto: 4,
            nome_produto: "Cadeira Gamer ThunderX3",
            desc_produto: "Cadeira ergonômica com ajuste de altura e inclinação",
            valor: 950.00
        },
        {
            cod_produto: 5,
            nome_produto: "Fone de Ouvido JBL Tune 510BT",
            desc_produto: "Fone Bluetooth com até 40h de bateria",
            valor: 280.00
        },
        {
            cod_produto: 6,
            nome_produto: "Impressora Epson EcoTank L3250",
            desc_produto: "Impressora multifuncional com tanque de tinta econômico",
            valor: 890.00
        },
        {
            cod_produto: 7,
            nome_produto: "HD Externo Seagate 2TB",
            desc_produto: "HD portátil USB 3.0 com alta capacidade de armazenamento",
            valor: 450.00
        },
        {
            cod_produto: 8,
            nome_produto: "Caixa de Som Alexa Echo Dot",
            desc_produto: "Caixa de som inteligente com assistente virtual integrada",
            valor: 399.00
        },
        {
            cod_produto: 9,
            nome_produto: "Webcam Logitech C920",
            desc_produto: "Webcam Full HD 1080p com microfone estéreo",
            valor: 620.00
        },
        {
            cod_produto: 10,
            nome_produto: "Smartwatch Amazfit Bip U",
            desc_produto: "Relógio inteligente com monitoramento de saúde e notificações",
            valor: 560.00
        }
    ]);

