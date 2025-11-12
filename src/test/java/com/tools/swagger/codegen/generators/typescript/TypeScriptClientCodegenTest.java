package com.tools.swagger.codegen.generators.typescript;

import static org.hamcrest.CoreMatchers.is;
import static org.hamcrest.MatcherAssert.assertThat;
import static org.junit.jupiter.api.Assertions.assertTrue;

import io.swagger.codegen.v3.cli.SwaggerCodegen;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.junit.jupiter.api.Test;

class TypeScriptClientCodegenTest extends AbstractTypeScriptCodegenTest {

  private final TypeScriptClientCodegen codegen = new TypeScriptClientCodegen();

  public TypeScriptClientCodegenTest() {
    super(Paths.get("target/test-api-client"));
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
    assertArtifacts("api/", "petstore/api/");
    assertArtifacts("model/", "petstore/model/");
  }

  @Test
  void generateApiWithAuthentication() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/authentication/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("api/petApi.ts"), is(readFixture("authentication/api/petApi.ts")));
  }

  @Test
  void generateApiWithSigV4() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/sigv4/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("api/petApi.ts"), is(readFixture("sigv4/api/petApi.ts")));
  }

  @Test
  void generateApiWithSigV4Capitalized() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/sigv4-capital/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("api/petApi.ts"), is(readFixture("sigv4-capital/api/petApi.ts")));
  }

  @Test
  void generateApiWithSigV4WithoutSecuritySchemes() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/sigv4-without-security-schemes/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("api/petApi.ts"), is(readFixture("sigv4-without-security-schemes/api/petApi.ts")));
  }

  @Test
  void generateApiWithCustomSignature() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/custom-signature/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("api/petApi.ts"), is(readFixture("custom-signature/api/petApi.ts")));
  }

  @Test
  void generateApiWithExampleUsingTimeZone() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/timezone-example/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("api/petApi.ts"), is(readFixture("timezone-example/api/petApi.ts")));
  }

  @Test
  void generateApiWithAllOfType() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/all-of-type/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("model/food.ts"), is(readFixture("all-of-type/model/food.ts")));
  }

  @Test
  void generateApiWithOneOfTypeAllOfType() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/one-of-type-all-of-type/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("model/food.ts"), is(readFixture("one-of-type-all-of-type/model/food.ts")));
  }

  @Test
  void generateApiWithEnumWithSingleQuotes() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/enum-with-single-quotes/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("model/petNames.ts"), is(readFixture("enum-with-single-quotes/model/petNames.ts")));
  }

  @Test
  void generateApiWithCapitalizedOperatorId() {
    SwaggerCodegen.main(new String[]{
      "generate",
      "-l", codegen.getName(),
      "-i", "src/test/resources/fixture/operation-id-capitalization/openapi.yaml",
      "-o", artifacts.toString()
    });

    waitForThreadExecution();
    assertTrue(Files.exists(artifacts));
    assertThat(readArtifact("api/petApi.ts"), is(readFixture("operation-id-capitalization/api/petApi.ts")));
  }
}
