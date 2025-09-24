// Importa React e os hooks useEffect e useState
import React, { useEffect, useState } from 'react';
// Importa o arquivo de estilos CSS
import './NewsList.css';

// Define o componente funcional NewsList
const NewsList = () => {
  // Estado para armazenar as notícias recebidas da API
  const [news, setNews] = useState([]);
  // Estado para controlar se os dados ainda estão sendo carregados
  const [loading, setLoading] = useState(true);

  // useEffect executa uma vez quando o componente é montado
  useEffect(() => {
    // Função assíncrona para buscar notícias da API
    async function fetchNews() {
      try {
        // Faz a requisição para a NewsAPI usando a palavra-chave "Brasil"
        const res = await fetch(
          'https://newsapi.org/v2/everything?q=Brasil&language=pt&sortBy=publishedAt&pageSize=10&apiKey=0c80c76c50454d12bec4a6fbe6b69392'
        );

        // Se a resposta não for OK (status HTTP diferente de 200), lança erro
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        // Converte a resposta para JSON
        const json = await res.json();

        // Se a API retornar status diferente de "ok", lança erro
        if (json.status !== 'ok') throw new Error(json.message);

        // Atualiza o estado com os artigos recebidos
        setNews(json.articles || []);
      } catch (err) {
        // Em caso de erro, exibe no console e limpa o estado
        console.error('Erro ao buscar notícias:', err);
        setNews([]);
      } finally {
        // Finaliza o carregamento (independente de sucesso ou erro)
        setLoading(false);
      }
    }

    // Chama a função para buscar as notícias
    fetchNews();
  }, []); // Array vazio garante que o efeito rode apenas uma vez

  // JSX que será renderizado na tela
  return (
    <div className="NewsContainer">
      <h2>📰 Notícias Recentes! 📰</h2>

      {/* Se ainda estiver carregando, mostra mensagem de carregamento */}
      {loading ? (
        <p>Carregando notícias...</p>
      ) : news.length > 0 ? (
        // Se houver notícias, mapeia cada uma e exibe como card
        news.map((item, index) => (
          <div className="card" key={index}>
            {/* Se houver imagem, exibe */}
            {item.urlToImage && (
              <img
                src={item.urlToImage}
                alt={item.title}
                className="card-image"
              />
            )}

            {/* Título da notícia */}
            <h3>{item.title}</h3>

            {/* Fonte da notícia e data formatada */}
            <p className="meta">
              {item.source?.name} —{' '}
              {new Date(item.publishedAt).toLocaleDateString('pt-BR')}
            </p>

            {/* Descrição ou mensagem alternativa */}
            <p>{item.description || 'Sem descrição disponível.'}</p>

            {/* Link para ler a notícia completa */}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Leia mais →
            </a>
          </div>
        ))
      ) : (
        // Se não houver notícias, mostra mensagem
        <p>Nenhuma notícia disponível no momento.</p>
      )}
    </div>
  );
};

// Exporta o componente para ser usado em outros arquivos
export default NewsList;
