import { getVitrine } from "../../lib/store";
import ImoveisAbas from "./imoveis-abas";

// a vitrine muda sempre que o Paulo publica um anúncio: monta a cada visita
export const dynamic = "force-dynamic";

const WHATSAPP = "https://wa.me/5554996505799";
const wa = (msg) => `${WHATSAPP}?text=${encodeURIComponent(msg)}`;

export const metadata = {
  title: "Imóveis à venda em Veranópolis e região — Paulo Kasmirscki",
  description:
    "Vitrine de imóveis do ecossistema Paulo Kasmirscki: casas, apartamentos, terrenos e pontos comerciais à venda em Veranópolis e região.",
  alternates: { canonical: "/imoveis" },
};

export default async function Imoveis() {
  const imoveis = await getVitrine();
  return (
    <div className="rede-page vt-theme">
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="/" aria-label="Paulo Kasmirscki">
            <img src="/logo-mark.svg" alt="" />
            <span className="brand-name">Paulo Kasmirscki</span>
          </a>
          <div className="nav-actions">
            <a className="nav-login" href="/area" aria-label="Área de Membros">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4 0-7 2-7 5v1h14v-1c0-3-3-5-7-5z" />
              </svg>
              <span className="nav-login-txt">Área de Membros</span>
            </a>
            <a
              className="fp-top"
              href={wa("Olá Paulo! Vi a vitrine de imóveis e quero conversar.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z" />
              </svg>
              Falar com o Paulo
            </a>
          </div>
        </div>
      </header>

      <main className="container join-wrap">
        <div className="join-hero">
          <div className="eyebrow">Vitrine do ecossistema</div>
          <h1 className="mdl-title">
            Imóveis à <em>venda</em>
          </h1>
          <p className="join-lead">
            Lançamentos, loteamentos, casas, apartamentos, terrenos e pontos comerciais selecionados. Gostou
            de algum? Fale comigo e eu conduzo a negociação do começo ao fim.
          </p>
        </div>

        <ImoveisAbas imoveis={imoveis} />

        <section className="vt-corretor">
          <img src="/paulo-corretor.jpg" alt="Paulo Kasmirscki, corretor de imóveis" loading="lazy" />
          <div className="vt-corretor-txt">
            <div className="kick">Fale com o corretor</div>
            <h2>Paulo Kasmirscki</h2>
            <p>Corretor de Imóveis · CRECI-RS 77988. Eu te acompanho da primeira visita até a assinatura.</p>
          </div>
          <a
            className="btn btn-primary"
            href={wa("Olá Paulo! Vi a vitrine de imóveis e quero conversar.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conversar no WhatsApp
          </a>
        </section>

        <section className="vt-sell vt-indique">
          <div>
            <div className="kick">💰 Indique e ganhe</div>
            <h2>Conhece alguém procurando ou vendendo imóvel?</h2>
            <p>
              Indique para mim: eu conduzo a negociação como corretor e você
              recebe uma bonificação quando o negócio fechar. Você só apresenta;
              o resto é comigo.
            </p>
          </div>
          <div className="vt-sell-ctas">
            <a className="btn btn-primary" href="/ecossistema#indicar">
              Como funciona a indicação
            </a>
            <a className="btn btn-outline" href="/area#indicacoes">
              Indicar um imóvel
            </a>
          </div>
        </section>

        <section className="vt-sell">
          <div>
            <div className="kick">Quer vender o seu imóvel?</div>
            <h2>Cadastre o seu imóvel na Área de Membros</h2>
            <p>
              Você manda os dados e as fotos, eu avalio com você e preparo o
              anúncio. O endereço fica só comigo: aqui aparece apenas o bairro.
            </p>
          </div>
          <div className="vt-sell-ctas">
            <a className="btn btn-primary" href="/area#vender">
              Cadastrar meu imóvel
            </a>
            <a
              className="btn btn-outline"
              href={wa("Olá Paulo! Quero vender o meu imóvel.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar pelo WhatsApp
            </a>
          </div>
        </section>

        <p className="mdl-note">
          Paulo Kasmirscki · Corretor de imóveis · CRECI-RS 77988
        </p>
      </main>
    </div>
  );
}
