package ma.mundiapolis.inventory.repositories;

import ma.mundiapolis.inventory.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
