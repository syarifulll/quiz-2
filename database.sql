CREATE DATABASE flutter_crud;

USE flutter_crud;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0
    description text DEFAULT NULL
);

INSERT INTO `products` (`id`, `name`, `price`, `stock`, `description`) VALUES
(1, 'Produk K', 1000.00, 5, ''),
(2, 'Produk B', 2000.00, 10, '');
