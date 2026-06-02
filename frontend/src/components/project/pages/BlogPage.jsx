const posts = [
  { key: 'one', image: '/eshopper/images/blog/blog-one.jpg' },
  { key: 'two', image: '/eshopper/images/blog/blog-two.jpg' },
  { key: 'three', image: '/eshopper/images/blog/blog-three.jpg' },
]

function BlogPage() {
  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-sm-3">
            <div className="left-sidebar">
              <h2>Category</h2>
              <div className="panel-group category-products" id="accordian">
                <div className="panel panel-default"><div className="panel-heading"><h4 className="panel-title"><a href="#">Sportswear</a></h4></div></div>
                <div className="panel panel-default"><div className="panel-heading"><h4 className="panel-title"><a href="#">Mens</a></h4></div></div>
                <div className="panel panel-default"><div className="panel-heading"><h4 className="panel-title"><a href="#">Womens</a></h4></div></div>
                <div className="panel panel-default"><div className="panel-heading"><h4 className="panel-title"><a href="#">Kids</a></h4></div></div>
              </div>

              <div className="brands_products">
                <h2>Brands</h2>
                <div className="brands-name">
                  <ul className="nav nav-pills nav-stacked">
                    <li><a href="#"><span className="pull-right">(50)</span>Acne</a></li>
                    <li><a href="#"><span className="pull-right">(32)</span>Ronhill</a></li>
                    <li><a href="#"><span className="pull-right">(9)</span>Boudestijn</a></li>
                  </ul>
                </div>
              </div>

              <div className="price-range">
                <h2>Price Range</h2>
                <div className="well">
                  <input type="text" className="span2" defaultValue="" data-slider-min="0" data-slider-max="600" data-slider-step="5" data-slider-value="[250,450]" id="sl2" />
                  <br />
                  <b>$ 0</b> <b className="pull-right">$ 600</b>
                </div>
              </div>

              <div className="shipping text-center">
                <img src="/eshopper/images/home/shipping.jpg" alt="shipping" />
              </div>
            </div>
          </div>

          <div className="col-sm-9">
            <div className="blog-post-area">
              <h2 className="title text-center">Latest From our Blog</h2>

              {posts.map((post) => (
                <div className="single-blog-post" key={post.key}>
                  <h3>Girls Pink T Shirt arrived in store</h3>
                  <div className="post-meta">
                    <ul>
                      <li><i className="fa fa-user" /> Mac Doe</li>
                      <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                      <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                    </ul>
                    <span>
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star-half-o" />
                    </span>
                  </div>
                  <a href="#"><img src={post.image} alt="blog" /></a>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut
                    labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                  </p>
                  <a className="btn btn-primary" href="#">Read More</a>
                </div>
              ))}

              <div className="pagination-area">
                <ul className="pagination">
                  <li><a href="#" className="active">1</a></li>
                  <li><a href="#">2</a></li>
                  <li><a href="#">3</a></li>
                  <li><a href="#"><i className="fa fa-angle-double-right" /></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogPage
