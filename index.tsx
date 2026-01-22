import React, { useState } from "react";
import { createRoot } from "react-dom/client";

// --- ICONS ---
const BuildingIcon = () => <span>🏢</span>;
const BriefcaseIcon = () => <span>💼</span>;
const CloseIcon = () => <span>&times;</span>;
const StarIcon = () => <span style={{ color: "#eab308" }}>★</span>;
const PlusIcon = () => <span>+</span>;
const QuoteIcon = () => (
  <svg width="32" height="32" viewBox="0 0 448 512" fill="currentColor" style={{ opacity: 0.3 }}>
    <path d="M96 96C42.98 96 0 138.1 0 192s42.98 96 96 96c11.28 0 21.95-2.305 32-5.879V288c0 35.3-28.7 64-64 64c-17.67 0-32 14.33-32 32s14.33 32 32 32c70.58 0 128-57.42 128-128V192C192 138.1 149 96 96 96zM448 192c0-53.02-42.98-96-96-96s-96 42.98-96 96s42.98 96 96 96c11.28 0 21.95-2.305 32-5.879V288c0 35.3-28.7 64-64 64c-17.67 0-32 14.33-32 32s14.33 32 32 32c70.58 0 128-57.42 128-128V192z"></path>
  </svg>
);

// --- MOCK DATA ---
const MOCK_USERS: Record<string, { pass: string; role: string; name: string }> = {
  "empresa_demo": { 
    pass: "demo123", 
    role: "Empresa Contratante", 
    name: "TechSolutions S.A." 
  },
  "rh_expert": { 
    pass: "demo123", 
    role: "Prestador de RH", 
    name: "Ana Silva Consultoria" 
  }
};

const MOCK_SERVICES = [
  {
    id: 1,
    title: "Headhunting para Devs Senior",
    provider: "Ana Silva Consultoria",
    price: "€ 2.500 / vaga",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    category: "Recrutamento"
  },
  {
    id: 2,
    title: "Gestão de Folha de Pagamento",
    provider: "Payroll Pro",
    price: "€ 15 / funcionário",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80",
    category: "Administração"
  },
  {
    id: 3,
    title: "Treinamento de Liderança Ágil",
    provider: "Mindset Agile",
    price: "€ 800 / dia",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    category: "Treinamento"
  },
  {
    id: 4,
    title: "Consultoria Jurídica Trabalhista",
    provider: "Legal RH",
    price: "€ 150 / hora",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80",
    category: "Jurídico"
  }
];

// --- TYPES ---
type ViewState = "LANDING" | "LOGIN" | "DASHBOARD";

function App() {
  const [currentView, setCurrentView] = useState<ViewState>("LANDING");
  
  // Login State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [flash, setFlash] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string } | null>(null);

  // Widget state
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);

  // --- ACTIONS ---

  const handleFill = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    setFlash(true);
    setIsWidgetOpen(false);
    setTimeout(() => setFlash(false), 1000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const userAccount = MOCK_USERS[username];
    if (userAccount && userAccount.pass === password) {
      setCurrentUser({ name: userAccount.name, role: userAccount.role });
      setCurrentView("DASHBOARD");
    } else {
      alert("Credenciais inválidas! Use o widget de demonstração.");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUsername("");
    setPassword("");
    setCurrentView("LANDING"); // Go back to landing page on logout
  };

  const navigateToLogin = () => {
    setCurrentView("LOGIN");
  };

  // --- COMPONENT: LANDING PAGE ---
  if (currentView === "LANDING") {
    return (
      <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", color: "#334155", lineHeight: "1.6" }}>
        
        {/* Navigation */}
        <nav style={{ 
          display: "flex", justifyContent: "space-between", alignItems: "center", 
          padding: "1.5rem 2rem", backgroundColor: "white", boxShadow: "0 2px 4px rgba(0,0,0,0.05)", position: "sticky", top: 0, zIndex: 100 
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: "bold", fontSize: "1.25rem", color: "#1e293b" }}>
            <div style={{ width: "32px", height: "32px", background: "#2563eb", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>M</div>
            Mcommerce RH
          </div>
          <button 
            onClick={navigateToLogin}
            style={{ 
              padding: "0.6rem 1.5rem", backgroundColor: "#2563eb", color: "white", 
              border: "none", borderRadius: "6px", fontWeight: "600", cursor: "pointer", transition: "0.2s" 
            }}
          >
            Área do Cliente
          </button>
        </nav>

        {/* Hero Section */}
        <header style={{ 
          padding: "4rem 2rem", 
          background: "linear-gradient(90deg, #f8fafc 50%, #eff6ff 50%)", 
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{ maxWidth: "1200px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
            
            <div style={{ position: "relative" }}>
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                alt="Equipe colaborando" 
                style={{ width: "100%", borderRadius: "12px", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }} 
              />
            </div>

            <div>
              <h1 style={{ fontSize: "2.5rem", fontWeight: "800", color: "#0f172a", lineHeight: "1.2", marginBottom: "1.5rem" }}>
                Transformando Serviços de RH Através da Inovação
              </h1>
              <p style={{ fontSize: "1.1rem", color: "#64748b", marginBottom: "2rem" }}>
                Conectamos empresas aos melhores prestadores de serviços de Recursos Humanos em uma plataforma ágil e segura.
              </p>
              <button 
                onClick={navigateToLogin}
                style={{ 
                  padding: "1rem 2rem", backgroundColor: "#0f172a", color: "white", 
                  border: "none", borderRadius: "8px", fontSize: "1rem", fontWeight: "600", cursor: "pointer" 
                }}
              >
                Começar Agora
              </button>
            </div>
          </div>
        </header>

        {/* About Section */}
        <section style={{ padding: "6rem 2rem", backgroundColor: "#ffffff" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ marginBottom: "4rem" }}>
              <h2 style={{ fontSize: "2rem", color: "#1e293b", marginBottom: "1rem" }}>Conheça a Mcommerce e Nosso Compromisso</h2>
              <div style={{ width: "60px", height: "4px", backgroundColor: "#2563eb" }}></div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "4rem", alignItems: "start" }}>
              <div>
                <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                  A Mcommerce é uma empresa inovadora localizada em Portugal, que se especializa na criação de e-commerces de serviços de RH. 
                  Utilizando tecnologia de ponta, a Mcommerce destaca-se em otimizar a experiência do usuário, vendendo serviços como produtos 
                  e proporcionando um checkout simplificado e uma interface minimalista.
                </p>
                <p style={{ fontSize: "1.1rem", color: "#64748b" }}>
                  Nossa abordagem personalizada visa atender diferentes categorias, incluindo Recrutamento Instantâneo e Gestão de Talentos, 
                  sempre com foco na satisfação do cliente. Nossos clientes têm alcançado melhorias significativas na eficiência de seus serviços de RH.
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80" 
                alt="Reunião online" 
                style={{ width: "100%", borderRadius: "12px", objectFit: "cover", height: "300px" }} 
              />
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section style={{ padding: "5rem 2rem", backgroundColor: "#1e293b", color: "white", textAlign: "center" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
             <div style={{ marginBottom: "1.5rem", color: "#94a3b8" }}><QuoteIcon /></div>
             <blockquote style={{ fontSize: "1.5rem", fontStyle: "italic", fontWeight: "300", margin: "0 0 2rem 0" }}>
               "Acreditamos que a inovação é a chave para transformar o futuro dos serviços de RH."
             </blockquote>
             <cite style={{ fontStyle: "normal", fontWeight: "bold", color: "#e2e8f0" }}>— João Silva, CEO</cite>
          </div>
        </section>

        {/* Evolution Section */}
        <section style={{ padding: "6rem 2rem", backgroundColor: "#f8fafc" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
                <img 
                   src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80" 
                   alt="Jovens trabalhando"
                   style={{ width: "100%", borderRadius: "8px", height: "250px", objectFit: "cover" }}
                />
                 <img 
                   src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80" 
                   alt="Mentoria"
                   style={{ width: "80%", borderRadius: "8px", height: "200px", objectFit: "cover", marginLeft: "auto" }}
                />
              </div>

              <div>
                <h2 style={{ fontSize: "2rem", color: "#1e293b", marginBottom: "1.5rem" }}>A Evolução da Mcommerce desde a Sua Fundação</h2>
                <p style={{ marginBottom: "1.5rem" }}>
                  Desde a sua fundação, a Mcommerce tem se dedicado a criar soluções inovadoras em e-commerce para serviços de RH. 
                  Ao longo dos anos, configuramos uma forte presença no mercado, atendendo empresas de diversos setores.
                </p>
                <p>
                  Nosso foco na personalização e na excelência no atendimento ao cliente nos permitiu construir relações duradouras e resultados significativos para nossos parceiros. 
                  Com uma equipe especializada, continuamos a expandir nossos serviços e a inovar na indústria de recursos humanos.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ backgroundColor: "#0f172a", color: "#94a3b8", padding: "3rem 2rem", textAlign: "center", fontSize: "0.9rem" }}>
          <p>© 2025 Mcommerce RH. Todos os direitos reservados.</p>
          <p style={{ marginTop: "0.5rem" }}>Portugal • Inovação em RH</p>
        </footer>

      </div>
    );
  }

  // --- COMPONENT: DASHBOARD ---
  if (currentView === "DASHBOARD" && currentUser) {
    const isProvider = currentUser.role === "Prestador de RH";

    return (
      <div style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        display: "flex",
        flexDirection: "column"
      }}>
        {/* Navbar */}
        <header style={{
          backgroundColor: "white",
          padding: "0 2rem",
          height: "64px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #e2e8f0",
          zIndex: 50
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }} onClick={() => setCurrentView("LANDING")}>
            <div style={{ 
              width: "32px", height: "32px", background: "#2563eb", borderRadius: "6px", 
              display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" 
            }}>M</div>
            <h2 style={{ margin: 0, color: "#1e293b", fontSize: "1.2rem" }}>Mcommerce RH</h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <div style={{ textAlign: "right", lineHeight: "1.2" }}>
              <div style={{ fontWeight: "600", color: "#334155", fontSize: "0.9rem" }}>{currentUser.name}</div>
              <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{currentUser.role}</div>
            </div>
            <button 
              onClick={handleLogout}
              style={{
                padding: "0.5rem 1rem",
                border: "1px solid #cbd5e1",
                background: "white",
                borderRadius: "6px",
                cursor: "pointer",
                color: "#475569",
                fontSize: "0.85rem",
                fontWeight: "500",
                transition: "all 0.2s"
              }}
            >
              Sair
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto", width: "100%", flex: 1 }}>
          
          <div style={{ marginBottom: "2rem" }}>
            <h1 style={{ color: "#1e293b", margin: "0 0 0.5rem 0", fontSize: "1.8rem" }}>
              {isProvider ? "Painel do Prestador" : "Mercado de Serviços"}
            </h1>
            <p style={{ color: "#64748b" }}>
              {isProvider 
                ? "Gerencie seus serviços e acompanhe suas vendas." 
                : "Encontre os melhores profissionais de RH para sua empresa."}
            </p>
          </div>

          {/* --- VIEW: EMPRESA CONTRATANTE (MARKETPLACE) --- */}
          {!isProvider && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2rem" }}>
              {MOCK_SERVICES.map(service => (
                <div key={service.id} style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column"
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
                >
                  <div style={{ height: "160px", overflow: "hidden" }}>
                    <img src={service.image} alt={service.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "1.25rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: "600", marginBottom: "0.5rem" }}>
                      {service.category}
                    </div>
                    <h3 style={{ margin: "0 0 0.5rem 0", fontSize: "1.1rem", color: "#0f172a" }}>{service.title}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "1rem" }}>
                      <StarIcon />
                      <span style={{ fontSize: "0.9rem", fontWeight: "600", color: "#334155" }}>{service.rating}</span>
                      <span style={{ fontSize: "0.9rem", color: "#94a3b8" }}>• {service.provider}</span>
                    </div>
                    <div style={{ marginTop: "auto", paddingTop: "1rem", borderTop: "1px solid #f1f5f9", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: "700", color: "#0f172a", fontSize: "1.1rem" }}>{service.price}</span>
                      <button style={{
                        padding: "0.5rem 1rem",
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "500",
                        fontSize: "0.85rem",
                        cursor: "pointer"
                      }}>
                        Contratar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* --- VIEW: PRESTADOR DE RH (VENDOR DASHBOARD) --- */}
          {isProvider && (
            <div>
              <div style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h3 style={{ margin: 0, color: "#334155", fontSize: "1.2rem" }}>Meus Serviços Ativos</h3>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2rem" }}>
                
                {/* CARD 1: ADD NEW SERVICE (Prominent Action) */}
                <div style={{
                  backgroundColor: "#f8fafc",
                  borderRadius: "12px",
                  border: "2px dashed #cbd5e1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "300px",
                  cursor: "pointer",
                  color: "#64748b",
                  transition: "all 0.2s"
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#2563eb";
                  e.currentTarget.style.color = "#2563eb";
                  e.currentTarget.style.backgroundColor = "#eff6ff";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "#cbd5e1";
                  e.currentTarget.style.color = "#64748b";
                  e.currentTarget.style.backgroundColor = "#f8fafc";
                }}
                onClick={() => alert("Funcionalidade de criar serviço")}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}><PlusIcon /></div>
                  <div style={{ fontWeight: "600", fontSize: "1.1rem" }}>Criar Novo Serviço</div>
                  <div style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>Adicione uma nova oferta ao marketplace</div>
                </div>

                {/* EXISTING SERVICE 1 (Mocked for this user) */}
                 <div style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  flexDirection: "column"
                }}>
                  <div style={{ height: "160px", overflow: "hidden", position: "relative" }}>
                    <div style={{ position: "absolute", top: "10px", right: "10px", background: "rgba(0,0,0,0.6)", color: "white", padding: "4px 8px", borderRadius: "4px", fontSize: "0.75rem" }}>Ativo</div>
                    <img src={MOCK_SERVICES[0].image} alt={MOCK_SERVICES[0].title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "1.25rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: "600", marginBottom: "0.5rem" }}>
                      {MOCK_SERVICES[0].category}
                    </div>
                    <h3 style={{ margin: "0 0 0.5rem 0", fontSize: "1.1rem", color: "#0f172a" }}>{MOCK_SERVICES[0].title}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "1rem" }}>
                       <span style={{ fontSize: "0.9rem", color: "#64748b" }}>24 contratações este mês</span>
                    </div>
                    <div style={{ marginTop: "auto", paddingTop: "1rem", borderTop: "1px solid #f1f5f9", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: "700", color: "#0f172a", fontSize: "1.1rem" }}>{MOCK_SERVICES[0].price}</span>
                      <button style={{
                        padding: "0.5rem 1rem",
                        backgroundColor: "white",
                        color: "#475569",
                        border: "1px solid #cbd5e1",
                        borderRadius: "6px",
                        fontWeight: "500",
                        fontSize: "0.85rem",
                        cursor: "pointer"
                      }}>
                        Editar
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>
    );
  }

  // --- COMPONENT: LOGIN PAGE (Default Fallback if View is LOGIN) ---
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f1f5f9",
      padding: "20px",
      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif"
    }}>
      <div style={{ position: "absolute", top: "20px", left: "20px" }}>
        <button onClick={() => setCurrentView("LANDING")} style={{ border: "none", background: "transparent", color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
          ← Voltar ao início
        </button>
      </div>

      {/* --- Main Login Card --- */}
      <div style={{
        backgroundColor: "white",
        padding: "2.5rem",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
        width: "100%",
        maxWidth: "400px",
        position: "relative"
      }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ color: "#1e293b", margin: "0 0 0.5rem 0" }}>Mcommerce RH</h1>
          <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem" }}>Acesse sua conta para continuar</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="username" style={{ display: "block", marginBottom: "0.5rem", color: "#475569", fontSize: "0.9rem", fontWeight: "500" }}>
              Usuário ou E-mail
            </label>
            <input 
              type="text" 
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Digite seu usuário"
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "1rem",
                outline: "none",
                backgroundColor: flash ? "#fffbeb" : "white",
                transition: "background-color 0.5s, border-color 0.2s"
              }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label htmlFor="password" style={{ display: "block", marginBottom: "0.5rem", color: "#475569", fontSize: "0.9rem", fontWeight: "500" }}>
              Senha
            </label>
            <input 
              type="password" 
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite sua senha"
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "1rem",
                outline: "none",
                backgroundColor: flash ? "#fffbeb" : "white",
                transition: "background-color 0.5s, border-color 0.2s"
              }}
            />
          </div>

          <button style={{
            width: "100%",
            padding: "0.75rem",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background-color 0.2s"
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#1d4ed8"}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#2563eb"}
          >
            Entrar
          </button>
        </form>
        
        <div style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.85rem" }}>
          <a href="#" style={{ color: "#2563eb", textDecoration: "none" }}>Esqueceu a senha?</a>
        </div>
      </div>

      {/* --- Demo Helper Widget (Only on Login Page) --- */}
      <div style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        zIndex: 9999
      }}>
        {/* Floating Action Button (FAB) */}
        <button 
          onClick={() => setIsWidgetOpen(!isWidgetOpen)}
          style={{
            width: "56px",
            height: "56px",
            background: "linear-gradient(135deg, #2563eb, #1e40af)",
            color: "white",
            borderRadius: "50%",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            fontWeight: "bold",
            boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
            cursor: "pointer",
            transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: isWidgetOpen ? "rotate(90deg)" : "scale(1)"
          }}
          title="Acesso Demo Rápido"
        >
          {isWidgetOpen ? <CloseIcon /> : "?"}
        </button>

        {/* Modal / Menu */}
        {isWidgetOpen && (
          <div style={{
            position: "absolute",
            bottom: "75px",
            right: "0",
            width: "320px",
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            border: "1px solid #e2e8f0",
            overflow: "hidden",
            animation: "slideUp 0.2s ease-out",
            transformOrigin: "bottom right"
          }}>
            <style>{`
              @keyframes slideUp {
                from { opacity: 0; transform: scale(0.95) translateY(10px); }
                to { opacity: 1; transform: scale(1) translateY(0); }
              }
            `}</style>
            
            <div style={{
              background: "#f8fafc",
              padding: "16px",
              borderBottom: "1px solid #e2e8f0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <h4 style={{ margin: 0, fontSize: "16px", color: "#0f172a", fontWeight: "600" }}>Acesso de Demonstração</h4>
            </div>

            <p style={{ padding: "12px 16px 4px", margin: 0, fontSize: "13px", color: "#64748b" }}>
              Escolha um perfil para testar:
            </p>

            <div style={{ padding: "8px" }}>
              {/* Persona: Client */}
              <div 
                onClick={() => handleFill("empresa_demo", "demo123")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px",
                  marginBottom: "8px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  cursor: "pointer",
                  background: "white",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#eff6ff";
                  e.currentTarget.style.borderColor = "#bfdbfe";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.borderColor = "#e2e8f0";
                }}
              >
                <div style={{ fontSize: "24px", marginRight: "12px" }}><BuildingIcon /></div>
                <div style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                  <strong style={{ fontSize: "14px", color: "#334155" }}>Empresa Contratante</strong>
                  <small style={{ fontSize: "12px", color: "#64748b" }}>Para comprar serviços</small>
                </div>
                <button style={{
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: "500",
                  cursor: "pointer"
                }}>Usar</button>
              </div>

              {/* Persona: Vendor */}
              <div 
                onClick={() => handleFill("rh_expert", "demo123")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  cursor: "pointer",
                  background: "white",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#eff6ff";
                  e.currentTarget.style.borderColor = "#bfdbfe";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.borderColor = "#e2e8f0";
                }}
              >
                <div style={{ fontSize: "24px", marginRight: "12px" }}><BriefcaseIcon /></div>
                <div style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                  <strong style={{ fontSize: "14px", color: "#334155" }}>Prestador de RH</strong>
                  <small style={{ fontSize: "12px", color: "#64748b" }}>Para vender e gerenciar</small>
                </div>
                <button style={{
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: "500",
                  cursor: "pointer"
                }}>Usar</button>
              </div>
            </div>

            <div style={{
              background: "#f1f5f9",
              padding: "10px",
              textAlign: "center",
              fontSize: "11px",
              color: "#94a3b8",
              borderTop: "1px solid #e2e8f0"
            }}>
              Ambiente de Testes MVP v1.0
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById("root")!);
root.render(<App />);