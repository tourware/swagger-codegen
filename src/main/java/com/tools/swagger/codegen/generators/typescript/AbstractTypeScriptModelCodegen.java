package com.tools.swagger.codegen.generators.typescript;

import io.swagger.codegen.v3.CodegenModel;
import io.swagger.codegen.v3.generators.typescript.AbstractTypeScriptClientCodegen;
import io.swagger.v3.oas.models.media.*;

import java.io.File;
import java.util.*;
import java.util.stream.Collectors;

abstract class AbstractTypeScriptModelCodegen extends AbstractTypeScriptClientCodegen {

  public AbstractTypeScriptModelCodegen() {
    super();
    templateDir = "typescript";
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

  @Override
  public String toEnumValue(String value, String datatype) {
    String valueWithFormattedSingleQuotes = value.replaceAll("'", "´");
    return "number".equals(datatype) ? value : "'" + this.escapeText(valueWithFormattedSingleQuotes) + "'";
  }

  @Override
  public String getTypeDeclaration(Schema propertySchema) {
    if (propertySchema instanceof ArraySchema) {
      ArraySchema arraySchema = (ArraySchema) propertySchema;
      Schema items = arraySchema.getItems();
      String schemaType = getSchemaType(propertySchema);
      if ("Array".equals(schemaType)) {
        return getTypeDeclaration(items) + "[]";
      }
      return schemaType + "<" + getTypeDeclaration(items) + ">";

    } else if (propertySchema instanceof MapSchema && propertySchema.getAdditionalProperties() != null) {
      Schema additionalProperties = (Schema) propertySchema.getAdditionalProperties();
      return "{ [key: string]: " + getTypeDeclaration(additionalProperties) + "; }";

    } else if (propertySchema instanceof FileSchema) {
      return "Blob";

    } else if (propertySchema instanceof ObjectSchema) {
      return "any";

    } else {

      return super.getTypeDeclaration(propertySchema);
    }
  }

  @Override
  public String getSchemaType(Schema schema) {
    String swaggerType = super.getSchemaType(schema);
    if (isLanguagePrimitive(swaggerType) || isLanguageGenericType(swaggerType)) {
      return swaggerType;
    }
    return applyLocalTypeMapping(swaggerType);
  }

  @Override
  public Map<String, Object> postProcessModels(Map<String, Object> modelMap) {
    Map<String, Object> processedModelMap = super.postProcessModels(modelMap);

    @SuppressWarnings("unchecked")
    List<Map<String, Object>> models = (List<Map<String, Object>>) postProcessModelsEnum(processedModelMap).get("models");

    for (Map<String, Object> model : models) {

      CodegenModel codegenModel = (CodegenModel) model.get("model");
      Schema schema = (Schema) model.get("schema");
      List<Map<String, String>> tsImports = toTsImports(codegenModel, codegenModel.imports);

      // Ensure import are correct for composed schema with oneOf
      if (schema instanceof ComposedSchema) {
        tsImports.addAll(Optional.ofNullable(((ComposedSchema) schema).getOneOf()).orElse(Collections.emptyList())
          .stream()
          .map(oneOfSchema -> {
            HashMap<String, String> tsImport = new HashMap<>();
            if (oneOfSchema.get$ref() != null) {
              String modelName = refToModelName(oneOfSchema.get$ref());
              tsImport.put("classname", modelName);
              tsImport.put("filename", toModelFilename(modelName));
            } else if (oneOfSchema.getAllOf() != null) {
              List<Schema> allOfSchemas = oneOfSchema.getAllOf();
              allOfSchemas
                .stream()
                .forEach(allOfSchema -> {
                  if (allOfSchema.get$ref() != null) {
                    String modelName = refToModelName(allOfSchema.get$ref());
                    tsImport.put("classname", modelName);
                    tsImport.put("filename", toModelFilename(modelName));
                  }
                });
            }
            return tsImport;
          })
          .collect(Collectors.toList()));
      }
      model.put("tsImports", tsImports);
    }

    return processedModelMap;
  }

  @Override
  public String toModelFilename(String name) {
    return camelize(toModelName(name), true);
  }

  @Override
  public String toModelImport(String name) {
    return modelPackage() + '/' + toModelFilename(name);
  }

  @Override
  public String toInstantiationType(Schema property) {
    if (property instanceof ArraySchema) {
      ArraySchema arraySchema = (ArraySchema) property;
      String inner = getSchemaType(arraySchema.getItems());
      return instantiationTypes.get("array") + "<" + inner + ">";
    } else {
      return null;
    }
  }

  @Override
  protected void addAdditionPropertiesToCodeGenModel(CodegenModel codegenModel, Schema schema) {
    if (schema.getAdditionalProperties() == null) {
      return;
    }
    codegenModel.additionalPropertiesType = getTypeDeclaration((Schema) schema.getAdditionalProperties());
    addImport(codegenModel, codegenModel.additionalPropertiesType);
  }

  protected String toPath(String packageName) {
    return packageName.replace('.', File.separatorChar);
  }

  private String applyLocalTypeMapping(String type) {
    if (typeMapping.containsKey(type)) {
      type = typeMapping.get(type);
    }
    return type;
  }

  private boolean isLanguagePrimitive(String type) {
    return languageSpecificPrimitives.contains(type);
  }

  private boolean isLanguageGenericType(String type) {
    for (String genericType : languageGenericTypes) {
      if (type.startsWith(genericType + "<")) {
        return true;
      }
    }
    return false;
  }

  private String refToModelName(String ref) {
    String[] splitRef = ref.split("/");
    return toModelName(splitRef[splitRef.length - 1]);
  }

  private List<Map<String, String>> toTsImports(CodegenModel codegenModel, Set<String> imports) {
    List<Map<String, String>> tsImports = new ArrayList<>();
    for (String im : imports) {
      if (!im.equals(codegenModel.classname)) {
        HashMap<String, String> tsImport = new HashMap<>();
        tsImport.put("classname", im);
        tsImport.put("filename", toModelFilename(im));
        tsImports.add(tsImport);
      }
    }
    return tsImports;
  }
}
