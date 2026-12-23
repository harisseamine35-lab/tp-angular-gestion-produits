package ma.mundiapolis.inventory;

import ma.mundiapolis.inventory.entities.Product;
import ma.mundiapolis.inventory.repositories.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class InventoryBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(InventoryBackendApplication.class, args);
    }

    /** Données initiales (Computer, Printer, Smartphone comme dans la vidéo) */
    @Bean
    CommandLineRunner start(ProductRepository productRepository) {
        return args -> {
            // Insérer les données de démonstration uniquement si la table est vide.
            if (productRepository.count() == 0) {
                productRepository.save(new Product(null, "Computer", 1300, 10, true));
                productRepository.save(new Product(null, "Printer", 300, 20, false));
                productRepository.save(new Product(null, "Smartphone", 800, 5, true));
            }

            System.out.println("Produits disponibles :");
            productRepository.findAll().forEach(p -> System.out.println(p.getName()));
        };
    }
}
