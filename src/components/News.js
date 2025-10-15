// import React, { useEffect, useState } from "react";
// import Newsitem from "./Newsitem";
// import Spinner from "./Spinner";
// import PropTypes from "prop-types";
// import InfiniteScroll from "react-infinite-scroll-component";

// // export class News extends Component {
// const News = (props) => {
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1);
//   const [totalResults, setTotalResults] = useState(0);
//   // document.title=`${this.capitalize(props.category)}-Newsmonkey`;

//   const capitalize = (string) => {
//     return string.charAt(0).toUpperCase() + string.slice(1);
//   };

//   const updateNews = async () => {
//     props.setProgress(10);
//     const url = `https://newsapi.org/v2/top-headlines?country=${
//       props.country
//     }&category=${props.category}&apiKey=ba3f37f3553f45bfb6de4590d02e1954&page=${
//       page 
//     }&pageSize=${props.pageSize}`;
//     setLoading(true);

//     let data = await fetch(url);
//     props.setProgress(30);

//     let parsedData = await data.json();
//     props.setProgress(70);
//     setArticles(parsedData.articles);
//     setTotalResults(parsedData.totalResults);
//     setLoading(false);

//     props.setProgress(100);
//   };

//   useEffect(() => {
//     updateNews();
//     document.title = `${capitalize(props.category)}-Newsmonkey`;

//     // eslint-disable-line
//   }, []);

//   //  async componentDidMount(){
//   //   let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=ba3f37f3553f45bfb6de4590d02e1954&page=1&pageSize=${props.pageSize}`;
//   //       this.setState({loading:true});

//   //   let data=await fetch(url);
//   // let parsedData=await data.json()
//   // this.setState({articles:parsedData.articles,totalResults:parsedData.totalResults,loading:false})
//   // this.updateNews();
//   // }

//   // const handlepreclick = async () => {
//     //   console.log("pre ji");
//     //  let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=ba3f37f3553f45bfb6de4590d02e1954&page=${this.state.page-1}&pageSize=${props.pageSize}`;
//     //     this.setState({loading:true});

//     //   let data=await fetch(url);
//     // let parsedData=await data.json()
//     //   this.setState({
//     //     page: this.state.page-1,
//     //     articles:parsedData.articles,
//     //     loading:false
//     // })
//     // setState({page:state.page-1})
//     // setPage(page - 1);

//     // updateNews();
//   // };

//   // const handlenextclick = async () => {
//     //   if(!(this.state.page+1>Math.ceil(this.state.totalResults/props.pageSize))){

//     //
//     //   console.log("next");
//     //    let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=ba3f37f3553f45bfb6de4590d02e1954&page=${this.state.page+1}&pageSize=${props.pageSize}`;
//     //    this.setState({loading:true});
//     //   let data=await fetch(url);
//     // let parsedData=await data.json()

//     //   this.setState({
//     //     page: this.state.page+1,
//     //     articles:parsedData.articles,
//     //     loading:false
//     //   })
//     //  }
//     // setState({page:state.page+1})
//     // setPage(page + 1);
//     // updateNews();
//   // };

//   const fetchMoreData = async () => {
//     //  setState({page:state.page+1})
//     setPage(prevPage=>prevPage + 1);
//     const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=ba3f37f3553f45bfb6de4590d02e1954&page=${page}&pageSize=${props.pageSize}`;
//     // this.setState({loading:true});

//     let data = await fetch(url);
//     let parsedData = await data.json();
//     setArticles(articles.concat(parsedData.articles));
//     setTotalResults(parsedData.totalResults);
//     // this.setState({articles:articles.concat(parsedData.articles),
//     //   totalResults:parsedData.totalResults,
//     // })
//   };

//   // render() {
//   return (
//     <div className="container my-3">
//       <h1 className="text-center " style={{ marginTop: "60px" }}>
//         News monkey-Top headlines on {capitalize(props.category)}{" "}
//       </h1>
//       {loading && <Spinner />}

//       {/* <div className="row">
//          {!this.state.loading && this.state.articles.map((element)=>{
//          return   <div className="col-md-4" key={element.url}>
//             <Newsitem  title={element.title?element.title:""} description={element.description?element.description:""} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/>
//           </div>
//          })}
//         </div> */}

//       <InfiniteScroll
//         dataLength={articles.length}
//         next={fetchMoreData}
//         hasMore={articles.length !== totalResults}
//         // loader={<Spinner/>}
//       >
//         <div className="container">
//           <div className="row">
//             {articles.map((element) => {
//               return (
//                 <div className="col-md-4" key={element.url}>
//                   <Newsitem
//                     title={element.title ? element.title : ""}
//                     description={element.description ? element.description : ""}
//                     imageUrl={element.urlToImage}
//                     newsUrl={element.url}
//                     author={element.author}
//                     date={element.publishedAt}
//                     source={element.source.name}
//                   />
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </InfiniteScroll>

//       {/* <div className="container d-flex justify-content-between">
//           <button disabled={this.state.page<=1} type="button" className="btn btn-dark" onClick={this.handlepreclick}>&larr;Previous</button>
// <button disabled={this.state.page+1>Math.ceil(this.state.totalResults/props.pageSize)} type="button" className="btn btn-dark" onClick={this.handlenextclick}>Next &rarr;</button>

//         </div> */}
//     </div>
//   );
// };
// // }

// News.defaultProps = {
//   country: "us",
//   pageSize: 8,
//   category: "general",
// };
// News.propTypes = {
//   country: PropTypes.string,
//   pageSize: PropTypes.number,
//   category: PropTypes.string,
// };
// export default News;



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

News.defaultProps = {
  country: "us",
  pageSize: 4, // Reduce if still slow (try 4 or 6)
  category: "general",
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
};

export default News;
