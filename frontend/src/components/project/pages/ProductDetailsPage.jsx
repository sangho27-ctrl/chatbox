import { useParams } from 'react-router-dom';
import { useProductDetails } from '../../../hooks/useProducts';
import { useCategories } from '../../../hooks/useCategories';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../../store/cart.store';

function ProductDetailsPage() {
  const { id } = useParams();
  const { data: productData, isLoading: isLoadingProduct } = useProductDetails(id);
  const { data: categoriesData, isLoading: isLoadingCategories } = useCategories();
  const addToCart = useCartStore((state) => state.addToCart);

  const product = productData?.data;
  const categories = categoriesData?.data || [];

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  if (isLoadingProduct) return <div className="container"><p>Loading product details...</p></div>;
  if (!product) return <div className="container"><p>Product not found.</p></div>;

  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-sm-3">
            <div className="left-sidebar">
              <h2>Category</h2>
              <div className="panel-group category-products" id="accordian">
                {isLoadingCategories ? (
                  <p>Loading...</p>
                ) : (
                  categories.map((category) => (
                    <div className="panel panel-default" key={category.id}>
                      <div className="panel-heading">
                        <h4 className="panel-title">
                          <Link to={`/shop?category_id=${category.id}`}>{category.name}</Link>
                        </h4>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="col-sm-9 padding-right">
            <div className="product-details">
              <div className="col-sm-5">
                <div className="view-product">
                  <img src={product.thumbnail || "/eshopper/images/product-details/1.jpg"} alt={product.name} />
                </div>
              </div>
              <div className="col-sm-7">
                <div className="product-information">
                  <img src="/eshopper/images/product-details/new.jpg" className="newarrival" alt="new" />
                  <h2>{product.name}</h2>
                  <p>Web ID: {product.id}</p>
                  <span>
                    <span>US ${product.price}</span>
                    <button type="button" className="btn btn-fefault cart" onClick={handleAddToCart}>
                      <i className="fa fa-shopping-cart" /> Add to cart
                    </button>
                  </span>
                  <p><b>Availability:</b> {product.stock > 0 ? 'In Stock' : 'Out of Stock'}</p>
                  <p><b>Category:</b> {product.category?.name}</p>
                  <p>{product.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
