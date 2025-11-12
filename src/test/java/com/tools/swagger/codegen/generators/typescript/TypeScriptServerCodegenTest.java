package com.tools.swagger.codegen.generators.typescript;

import static org.junit.jupiter.api.Assertions.assertTrue;

import io.swagger.codegen.v3.cli.SwaggerCodegen;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.junit.jupiter.api.Test;

class TypeScriptServerCodegenTest extends AbstractTypeScriptCodegenTest {

  private final TypeScriptServerCodegen codegen = new TypeScriptServerCodegen();

  TypeScriptServerCodegenTest() {
    super(Paths.get("target/test-api-server"));
  }

  @Test
  void generatePetStoreSample() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/petstore/openapi.yaml",
      "-o", artifacts.toString()
    });
    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertArtifacts("model/", "petstore/model/");
  }

  @Test
  void generatePetStoreSampleWithMap() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/map/openapi.yaml",
      "-o", artifacts.toString()
    });
    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertArtifacts("model/", "map/model/");
  }
}
