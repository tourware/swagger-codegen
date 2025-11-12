package com.tools.swagger.codegen.generators.typescript;

import static org.hamcrest.CoreMatchers.is;
import static org.hamcrest.MatcherAssert.assertThat;

import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Comparator;
import java.util.Objects;
import java.util.stream.Stream;
import lombok.SneakyThrows;
import org.junit.jupiter.api.BeforeEach;

public class AbstractTypeScriptCodegenTest {

  protected final Path artifacts;

  AbstractTypeScriptCodegenTest(Path artifacts) {
    this.artifacts = artifacts;
  }

  @BeforeEach
  protected void removeArtifacts() throws IOException {
    if (Files.exists(artifacts)) {
      Files.walk(artifacts)
        .sorted(Comparator.reverseOrder())
        .map(Path::toFile)
        .forEach(File::delete);
    }
  }

  @SneakyThrows
  protected void waitForThreadExecution() {
    long timeout = 4000;
    long period = 100;
    do {
      if (Thread.currentThread().getThreadGroup().activeCount() < 3) {
        return;
      } else {
        timeout -= period;
        Thread.sleep(period);
      }
    } while (timeout > 0);
  }

  @SneakyThrows
  protected String readArtifact(String path) {
    Path artifactPath = Paths.get(artifacts.toString() + "/" + path);
    StringBuilder lines = new StringBuilder();

    Files
      .lines(artifactPath, StandardCharsets.UTF_8)
      .forEach(line -> lines.append(line).append("\n"));

    return lines.toString();
  }

  @SneakyThrows
  protected String readFixture(String path) {
    return new String(
      Files.readAllBytes(Paths.get(getClass().getResource("/fixture/" + path).toURI())));
  }

  protected void assertArtifacts(String path, String expectedFixturePath) {
    Stream.of(Objects.requireNonNull(new File(artifacts.toString() + "/" + path).listFiles()))
      .forEach(file -> assertThat(file.getName(), readArtifact(path + file.getName()),
        is(readFixture(expectedFixturePath + file.getName()))));
  }
}
