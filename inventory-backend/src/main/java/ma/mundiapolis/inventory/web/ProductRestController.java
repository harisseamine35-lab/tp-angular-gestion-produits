package ma.mundiapolis.inventory.web;

import ma.mundiapolis.inventory.entities.Product;
import ma.mundiapolis.inventory.repositories.ProductRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("*") // Autorise les requêtes depuis Angular (http://localhost:4200)
@RequestMapping("/products")
public class ProductRestController {

    private final ProductRepository productRepository;

    public ProductRestController(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @GetMapping
    public List<Product> products() {
        return productRepository.findAll();
    }

    @GetMapping("/{id}")
    public Product product(@PathVariable Long id) {
        return findOrThrow(id);
    }

    /** Exercice 1 : création */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Product save(@RequestBody Product product) {
        product.setId(null);
        return productRepository.save(product);
    }

    /** Mise à jour complète */
    @PutMapping("/{id}")
    public Product update(@PathVariable Long id, @RequestBody Product product) {
        findOrThrow(id);
        product.setId(id);
        return productRepository.save(product);
    }

    /** Exercice 2 : mise à jour partielle (ex. {"selected": true}) */
    @PatchMapping("/{id}")
    public Product patch(@PathVariable Long id, @RequestBody Map<String, Object> fields) {
        Product p = findOrThrow(id);
        if (fields.containsKey("name")) p.setName((String) fields.get("name"));
        if (fields.containsKey("price")) p.setPrice(((Number) fields.get("price")).doubleValue());
        if (fields.containsKey("quantity")) p.setQuantity(((Number) fields.get("quantity")).intValue());
        if (fields.containsKey("selected")) p.setSelected((Boolean) fields.get("selected"));
        return productRepository.save(p);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        findOrThrow(id);
        productRepository.deleteById(id);
    }

    private Product findOrThrow(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Produit introuvable : " + id));
    }
}
