package ma.mundiapolis.inventory.web;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional // Chaque test annule ses modifications à la fin.
class ProductRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void listeContientLesTroisProduitsInitiaux() throws Exception {
        mockMvc.perform(get("/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3))
                .andExpect(jsonPath("$[0].name").value("Computer"));
    }

    @Test
    void corsAutoriseLOrigineAngular() throws Exception {
        mockMvc.perform(options("/products/1")
                        .header("Origin", "http://localhost:4200")
                        .header("Access-Control-Request-Method", "DELETE"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "*"));
    }

    @Test
    void creationPuisSuppression() throws Exception {
        String body = "{\"name\":\"Clavier\",\"price\":50,\"quantity\":3,\"selected\":false}";

        MvcResult creation = mockMvc.perform(post("/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Clavier"))
                .andReturn();

        JsonNode produitCree = objectMapper.readTree(creation.getResponse().getContentAsString());
        long idCree = produitCree.get("id").asLong();

        mockMvc.perform(delete("/products/" + idCree))
                .andExpect(status().isOk());
        mockMvc.perform(get("/products/" + idCree))
                .andExpect(status().isNotFound());
    }

    @Test
    void patchInverseSelected() throws Exception {
        mockMvc.perform(patch("/products/3")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"selected\":false}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.selected").value(false));
    }
}
