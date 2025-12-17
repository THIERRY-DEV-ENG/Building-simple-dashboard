const products = [
  { name: 'MacBook Pro 16"', category: 'Laptops', date: 'Dec 10, 2024', status: 'In Stock' },
  { name: 'Dell XPS 13', category: 'Laptops', date: 'Dec 9, 2024', status: 'In Stock' },
  { name: 'iPhone 15 Pro', category: 'Mobile', date: 'Dec 8, 2024', status: 'Low Stock' },
  { name: 'iPad Air', category: 'Tablets', date: 'Dec 7, 2024', status: 'In Stock' },
  { name: 'Surface Pro 9', category: 'Tablets', date: 'Dec 6, 2024', status: 'Out of Stock' }
];

export default function RecentProducts() {
  return (
    <section className="recent-products">
      <div className="section-header">
        <h3>Recent Added Products</h3>
      </div>
      <div className="recent-products-grid">
        {products.map((product) => (
          <div key={product.name} className="product-card">
            <div className="product-name">{product.name}</div>
            <div className="product-category">{product.category}</div>
            <div className="product-meta">
              <span className="product-date">{product.date}</span>
              <span className={`product-status status-${product.status.replace(/\s+/g, '').toLowerCase()}`}>
                {product.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


