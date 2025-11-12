package com.tools.swagger.codegen.generators.typescript;

import io.swagger.codegen.v3.CodegenType;
import io.swagger.codegen.v3.SupportingFile;
import java.io.File;
import lombok.extern.slf4j.Slf4j;

@Slf4j
public class TypeScriptServerCodegen extends AbstractTypeScriptModelCodegen {

  public TypeScriptServerCodegen() {
    super();
    outputFolder = "generated-code" + File.separator + getName();
    modelPackage = "model";

    languageSpecificPrimitives.add("Blob");
    typeMapping.put("file", "Blob");

    modelTemplateFiles.put("model.mustache", ".ts");
    supportingFiles.add(new SupportingFile("models.mustache", toPath(modelPackage()), "models.ts"));
    supportingFiles.add(new SupportingFile("index.mustache", toPath(modelPackage()), "index.ts"));
  }

  @Override
  public String getName() {
    return "typescript-server";
  }

  @Override
  public String getHelp() {
    return "Generates TypeScript server models and stubs.";
  }

  @Override
  public CodegenType getTag() {
    return CodegenType.SERVER;
  }

  @Override
  public boolean isDataTypeFile(final String dataType) {
    return dataType != null && dataType.equals("Blob");
  }

  @Override
  protected String getTemplateDir() {
    return templateDir;
  }

  @Override
  public String getDefaultTemplateDir() {
    return templateDir;
  }
}
