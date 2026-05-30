



import React, { useEffect, useState } from "react";
import Newsitem from "./Newsitem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capitalize = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const updateNews = async () => {
    try {
      props.setProgress(20);
      setLoading(true);
      const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=ba3f37f3553f45bfb6de4590d02e1954&page=1&pageSize=${props.pageSize}`;

      const res = await fetch(url);
      const data = await res.json();

      setArticles(data.articles || []);
      setTotalResults(data.totalResults || 0);
      setLoading(false);
      props.setProgress(100);
    } catch (error) {
      setLoading(false);
      console.error("Error fetching news:", error);
    }
  };

  useEffect(() => {
    updateNews();
    document.title = `${capitalize(props.category)} - NewsMonkey`;
  }, []);

  // ✅ FIXED fetchMoreData (page bug)
  const fetchMoreData = async () => {
    const nextPage = page + 1;
    setPage(nextPage);

    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=ba3f37f3553f45bfb6de4590d02e1954&page=${nextPage}&pageSize=${props.pageSize}`;
    const res = await fetch(url);
    const data = await res.json();
    
    setArticles((prevArticles) => prevArticles.concat(data.articles));
    setTotalResults(data.totalResults);
  };

  return (
    <div className="container my-3">
      <h1 className="text-center" style={{ marginTop: "60px" }}>
        NewsMonkey - Top Headlines on {capitalize(props.category)}
      </h1>
      {loading && <Spinner />}

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalResults}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row">
            {articles.map((element) => (
              <div className="col-md-4" key={element.url}>
                <Newsitem
                  title={element.title || ""}
                  description={element.description || ""}
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default News;
