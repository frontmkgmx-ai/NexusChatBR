import React from "react";
import { motion } from "motion/react";
import { Zap, Shield, Smartphone, Sparkles, MessageSquare, Globe, Phone } from "lucide-react";

const newsItems = [
  {
    title: "Novo Perfil de Usuário Arrojado",
    description: "Sua página de perfil de usuário acabou de ficar muito melhor! Reinventamos a estrutura inspirados diretamente nas maiores plataformas de gamers. Agora sua experiência tem um background vibrante, suas conexões expostas em cards modernos e um banner irado. Personalizar seu perfil nunca foi tão gratificante!",
    icon: Sparkles,
  },
  {
    title: "Sincronização Rápida e Perfil Completo",
    description: "Agora você pode acompanhar a sincronização das suas mensagens ao abrir o app no celular, com um novo indicador de progresso super fluido! Além disso, o seu perfil está mais completo: agora exibe o seu número de telefone e o e-mail da sua conta conectada, garantindo mais transparência nas suas informações. E para completar, os vídeos no chat receberam um novo player nativo super rápido.",
    icon: Sparkles,
  },
  {
    title: "S3 Protocol Nativo!",
    description: "Substituímos o envio REST pelo protocolo oficial AWS S3 da Amazon nativo pro Supabase. Resolvemos as permissões que impediam o envio da sua foto de perfil e outros arquivos. O app agora usa @aws-sdk/client-s3 com chaves VIP, fazendo a mídia fluir como nunca antes!",
    icon: Sparkles,
  },
  {
    title: "Migração Concluída para Supabase!",
    description: "Para trazer ultra velocidade na entrega de mídias, o armazenamento agora é Supabase S3.",
    icon: Sparkles,
  },
  {
    title: "Chamadas com Layout Inteligente",
    description: "Você não precisa mais se preocupar com as câmeras dos seus amigos cortadas na tela! Atualizamos o design das chamadas para se adaptar automaticamente.",
    icon: Sparkles,
  },
  {
    title: "Chamadas mais Estáveis e Rápidas",
    description: "Resolvemos um travamento que ocorria durante as conexões de chamadas, onde a medição da qualidade da rede falhava em certas condições, derrubando o app. Agora o aplicativo se mantém firme mesmo sob instabilidades.",
    icon: Sparkles,
  },
  {
    title: "Correção Sólida de Envio de Arquivos",
    description: "Corrigido um erro que exibia mensagens indecifráveis no meio dos uploads, resultando em falhas. O Proxy API nativo agora lida melhor com exceções para que nenhuma foto quebre o fluxo!",
    icon: Sparkles,
  },
  {
    title: "Chamadas P2P Estabilizadas!",
    description: "Redefinimos a arquitetura para garantir que vocês dois entrem perfeitamente sincronizados na mesma sala. Além disso, criadores da chamada agora também podem ver o botão 'Entrar na Chamada' para reconectar sem problemas!",
    icon: Phone,
  },
  {
    title: "Chamadas Nativas e Correção de Avatares",
    description: "Agora todas as ligações de áudio e vídeo exibem botões de `Entrar na Chamada` para os outros usuários. Nós também corrigimos e reforçamos o carregamento de fotos de perfis que não estavam sendo exibidos para terceiros.",
    icon: Sparkles,
  },
  {
    title: "Integração Refinada de Arquivos",
    description: "Implementamos uma correção definitiva para falhas nos uploads! Agora fotos de perfil, imagens, vídeos e arquivos são processados diretamente pelo NodeJs Python Bucket API nativamente.",
    icon: Sparkles,
  },
  {
    title: "Media Embed e iFrames Nativos",
    description: "Visualização e embed de medias com HTTP 206 usando python em alta performance e qualidade ininterrupta, garantindo precisão frame a frame em streams 1080p.",
    icon: Globe,
  },
  {
    title: "Chamadas Avançadas",
    description: "Para entregar conversões e chamadas ultra fluidas, implementamos detecção de qualidade de áudio que indica a sua latência, melhorias drásticas nas configurações em que você pode desligar o cancelamento de ruído, escolher microfones, saídas de som e definir modos de áudio, incluindo Ultra Alta Fidelidade!",
    icon: Sparkles,
  },
  {
    title: "Status Melhorados",
    description: "Você ganhou suporte oficial para personalizar, enviar sua foto e manter contato em tempo real em um 'Inpage' melhorado com UI repaginada.",
    icon: MessageSquare,
  },
  {
    title: "Criptografia de Ponta a Ponta",
    description: "Agora todas as suas conversas são protegidas por criptografia de ponta a ponta. Isso significa que apenas você e a pessoa com quem você está conversando podem ler as mensagens.",
    icon: Shield,
  },
  {
    title: "Aceleração de Hardware",
    description: "Implementamos suporte a aceleração de hardware para melhor desempenho em dispositivos móveis Android. Agora, transições, animações e o processamento de imagens e vídeos são muito mais fluidos e responsivos.",
    icon: Smartphone,
  },
  {
    title: "Interface Fluida com Framer Motion",
    description: "Toda a interface do aplicativo foi repensada com Framer Motion para oferecer uma experiência de navegação nativa e ultra-suave.",
    icon: Zap,
  },
  {
    title: "Comunidades",
    description: "A funcionalidade de Comunidades é o novo espaço para se conectar com pessoas de interesses convergentes. Em sua fase inicial, estamos escalando a infraestrutura.",
    icon: Globe,
  }
];

export default function NewsView() {
  return (
    <motion.div 
      key="news"
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 20, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col h-full absolute inset-0 w-full pt-4 bg-[#111214]"
    >
      <div className="px-5 py-4 shrink-0 border-b border-[#2B2D31]">
        <h2 className="text-2xl font-bold text-zinc-100 tracking-tight">Changelog <span className="text-sm font-normal text-zinc-500 bg-[#2B2D31] px-2 py-0.5 rounded-full">v1.0.4</span></h2>
        <p className="text-zinc-500 text-sm mt-1">Acompanhe as últimas melhorias e correções.</p>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar pb-20 px-5 pt-8 space-y-8">
        {newsItems.map((item, index) => (
          <div key={index} className="relative pl-8 border-l border-[#2B2D31] group">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-[#1e1f22] border-2 border-[#2B2D31] group-hover:border-indigo-500 transition-colors" />
            
            <div className="flex items-center gap-2 mb-2 text-zinc-500 group-hover:text-indigo-400 transition-colors">
              <item.icon className="w-4 h-4" />
              <h3 className="font-semibold text-zinc-200">
                {item.title}
              </h3>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
