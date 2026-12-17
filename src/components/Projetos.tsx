"use client";

import { ChartLine, ChevronsLeftRightEllipsis, CircleQuestionMark, Cog, File, Gauge, LayoutDashboard, LoaderPinwheel, Lock, LucideProps, MonitorSmartphone, Palette, Pencil, ReceiptText, ScanQrCode, SearchCheck, UserRoundPlus } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";
import { BlurHeading } from "@/components/SalesEffects";
import SingleItem from "./ui/SingleItem";

interface listItems {
    icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>,
    title: string,
    content: string,
}

const itemsList: listItems[][] = [
    [
        {title: "Dashboard", icon: LayoutDashboard, content: "O dashboard gera todas as métricas necessárias para CSM, dessa forma é possível ver a quantidade de clientes, ordens em aberto, o faturamento bruto e líquido do mês e comparar com os 6 meses anteriores. Dessa forma tem mais controle financeiro."},
        {title: "Criar OS", icon: UserRoundPlus, content: "É possível buscar um cliente cadastrado pelo Nome, Email, Telefone ou CEP se existir ele será listado. Caso não exista será criado junto com a OS. Ao digitar o CEP será buscado automaticamente pelo endereço do cliente, faltando apenas o complemento para maiores detalhes."},
        {title: "Gerar OS", icon: File, content: "Faz a expedição de um PDF com todos os dados do cliente, produto e empresa."},
        {title: "Gerar Recibo", icon: ReceiptText, content: "Faz a expedição do recibo através de um PDF sobre os dados da ordem, confirmando o pagamento e finalização do serviço"},
        {title: "QR Code", icon: ScanQrCode, content: "A ordem de serviço tem um QR Code tanto para o cliente, quanto para a empresa. O QR Code do cliente é possível ver o Status da ordem: \"Em análise\" ou \"Finalizada\". Para a empresa pelo WebApp é possível utilizar a câmera do celular para obter todos os dados da ordem e finalizar ou editar pelo celular"},
    ],
    [
        {title: "PWA (Progressive Web App)", icon: LoaderPinwheel, content: "É realizado toda a otimização necessária para o Website funcionar perfeitamente como App. Utilizando PWA é possível deixar \"instalado\" e acessar em qualquer lugar a qualquer hora desde que se tenha internet."},
        {title: "Velocidade", icon: Gauge, content: "Para manter a velocidade e desempenho, cada requisição é pensada e otimizada utilizando estrutura de dados para retornar o menor tempo possível."},
        {title: "Segurança", icon: Lock, content: "Para manter a segurança em sessões privadas, foi utilizado o JWT para crias hash das sessões e foram armazenados em Cookies HttpOnly e Strict, antes de realizar qualquer ação é realizado toda a verificação do hash pelo back-end para validar essa sessão. A parte de gerenciamento de autenticação são realizadas pelo Firebase Admin Auth"},
        {title: "Tecnologias", icon: ChevronsLeftRightEllipsis, content: "Vários projetos foram desenvolvidos, dentre eles já utilizei as seguintes tecnologias: NextJS, ReactJS, TypeScript, JavaScript, PHP, MySQL, PostgreSQL, DynamoDB, D1, Firebase, TailWindCSS, BootStrap"},
    ],
    [
        {title: "Desempenho", icon: ChartLine, content: "A partir de vários treinamentos conseguiu como média 97% de acurácia."},
        {title: "Implementação", icon: Pencil, content: "A partir de uma API, foi possível disponibilizar a interação da IA com um website. No website mostra os resultados das notícias recentemente classificadas, possuí um histórico contendo todas as classificações realizadas anteriormente podendo ser filtradas pela classificação e palavra."},
        {title: "Configurações", icon: Cog, content: "Foi desenvolvido com Python, utilizando como rede neural o CNN (Convolutional Neural Network) + BERTimbau da Neuralmind para realizar PLN (Processamento de Linguagem Natural)."},
    ],
    [
        {title: "Problema / Solução", icon: CircleQuestionMark, content: "Ordenar de fato as imagens não é a solução direta, isso porque tentar colocar 100 mil imagens na memória para conseguir ordenar não é viável. A solução é ordenar algum metadado relacionado e recuperar a imagem correspondente através do ID."},
        {title: "Desempenho", icon: ChartLine, content: "Com o total de 103.117 mil dados cada um com 2 imagens, foi possível ordenar através de um código gerado aleatoriamente na hora do cadastro, com um tempo total de 32ms pelo MergeSort."},
        {title: "Tecnologias", icon: ChevronsLeftRightEllipsis, content: "Projeto desenvolvido com Java e MySQL."},
    ],
    [
        {title: "Interface", icon: MonitorSmartphone, content: "Totalmente responsiva."},
        {title: "Design", icon: Palette, content: "Atrativo, moderno e desempenho otimizado."},
        {title: "SEO", icon: SearchCheck, content: "SEO otimizado, seja encontrado pelas pesquisas, ganhe mais cliques e acessos."},
    ],
]

const projetos = [
    {
        titulo: "Tesky",
        about: "Plataforma que conecta quem precisa contratar serviços domésticos a profissionais da região. Reúne a publicação de diárias, as candidaturas, o pagamento e as avaliações após o serviço.",
        image: "/projeto-tesky.jpeg",
        list: [
            {
                title: "Publicação e contratação",
                icon: UserRoundPlus,
                content: "Contratantes publicam diárias e acompanham as candidaturas. Profissionais podem propor outro valor, acompanhar a contratação e avaliar a outra parte após o serviço.",
            },
            {
                title: "Busca por texto e localização",
                icon: SearchCheck,
                content: "A busca semântica entende a intenção por trás dos termos digitados. Um mapa interativo ajuda a encontrar diárias próximas.",
            },
            {
                title: "Pagamento integrado",
                icon: ReceiptText,
                content: "O Stripe autoriza o pagamento no checkout. Na conclusão, a plataforma captura o valor e repassa a parte do profissional pelo Stripe Connect.",
            },
            {
                title: "Tecnologias e processamento",
                icon: ChevronsLeftRightEllipsis,
                content: "A aplicação usa Next.js, React, TypeScript, PostgreSQL e Firebase. Filas com prioridade organizam tarefas de IA, e-mails e notificações.",
            },
        ],
        link: "https://tesky.vercel.app/",
    },
    {
        titulo: "Dashboard CSM",
        about: "Trata-se de um projeto WebApp real, no qual foi desenvolvido uma dashboard para expedição de ordens de serviço, com todas funcionalidades para gerencia-las.",
        image: "/projeto1.png",
        list: itemsList[0],
        link: ""
    },
    {
        titulo: "WebApps",
        about: "Websites dinâmicos, autenticação, criptografia, checkout, e-commerce, catálogos.",
        image: "/projeto2.png",
        list: itemsList[1],
        link: "https://eletronicaowl.vercel.app/"
    },
    {
        titulo: "Inteligência Artificial",
        about: "Desenvolvimento da PlanetAI, seu objetivo é analisar sentimentos de conteúdos relacionados ao meio ambiente, classificando-os como positivos, negativos ou irrelevantes, caso não tenham relação com o tema.",
        image: "/projeto3.png",
        list: itemsList[2],
        link: "https://github.com/micher12/planetai"
    },
    {
        titulo: "Estrutura de dados",
        about: "Projeto que tem como objetivo ordenar 100 mil imagens sobre o bioma do cerrado. Para isso foi implementado 3 estruturas de dados para ordenar com a maior eficiência possível, os métodos escolhidos foram: TimSort, HeapSort e MergeSort.",
        image: "/projeto4.png",
        list: itemsList[3],
        link:"https://github.com/micher12/geoprocessamento"
    },
    {
        titulo: "Landing Page",
        about: "Desenvolvidas para maximizar a conversão de vendas ou servir como um mostruário elegante e moderno para apresentação de produtos, serviços ou portfólio.",
        image: "/projeto5.png",
        list: itemsList[4],
        link:"https://github.com/micher12/landingpage"
    },
]

export default function Projetos() {
    return (
        <section id="projetos" className="scroll-mt-24 py-14 md:py-22" aria-labelledby="projects-title">
            <div className="site-container">
                <BlurHeading
                    as="h2"
                    id="projects-title"
                    text="Projetos"
                    accentText="selecionados."
                    trigger="view"
                    inlineAccent
                    className="text-4xl leading-tight md:text-5xl"
                />
                <div className="mt-9 grid gap-7">
                    {projetos.map((item, index) => (
                        <SingleItem key={item.titulo} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
