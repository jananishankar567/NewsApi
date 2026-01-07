import React, { useEffect, useState } from 'react';
import Newsitem from './Newsitem';
const News = ({ category }) => {
  // create a state to store the news articles
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=3d617f3e7b1d4d1796dbf8bd03062692`)
      .then(res => res.json())
      .then(data => {
        setArticles(data.articles || []);
      });
  }, [category]);

  return (
    <div>
        <p>{category} News</p>
        <div style={{
            display:"grid", 
            gridTemplateColumns:"repeat(3, 1fr)",
            gap:"15px"
        }}>
            {/* looping through articles */}
            {articles.map((news,index)=> ( 
                <Newsitem 
                key ={index}
            title={news.title}
            description={news.description}
            image={news.urlToImage}
            url={news.url}
            />
        )
        )
    }
        </div>
    </div>
  );
};

export default News;
