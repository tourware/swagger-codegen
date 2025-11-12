package com.tools.swagger.codegen.generators.typescript;

import io.swagger.codegen.v3.CodegenModelFactory;
import io.swagger.codegen.v3.CodegenModelType;
import io.swagger.codegen.v3.CodegenOperation;
import io.swagger.codegen.v3.CodegenSecurity;
import io.swagger.codegen.v3.CodegenType;
import io.swagger.codegen.v3.SupportingFile;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.security.SecurityScheme;
import java.io.File;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.text.CaseUtils;

@Slf4j
public class TypeScriptClientCodegen extends AbstractTypeScriptModelCodegen {

  private static final String SIGV_4_AUTH = "sigv4";
  private static final String SIGV_4_AUTH_EXTENSION = "awsSigv4";
  private static final String CUSTOM_SIGNATURE_AUTH = "custom_signature";
  private static final String KEY_IN_HEADER = "x-is-key-in-header";
  private static final String APIGATEWAY_AUTHTYPE = "x-amazon-apigateway-authtype";

  public TypeScriptClientCodegen() {
    super();

    CodegenModelFactory.setTypeMapping(CodegenModelType.SECURITY, TypeScriptCodegenSecurity.class);
    outputFolder = "generated-code" + File.separator + getName();
    modelPackage = "model";
    apiPackage = "api";

    languageSpecificPrimitives.add("Blob");
    typeMapping.put("file", "Blob");

    modelTemplateFiles.put("model.mustache", ".ts");
    apiTemplateFiles.put("api.service.mustache", ".ts");
    supportingFiles.add(new SupportingFile("models.mustache", toPath(modelPackage()), "models.ts"));
    supportingFiles.add(new SupportingFile("index.mustache", toPath(modelPackage()), "index.ts"));
    supportingFiles
      .add(new SupportingFile("configuration.mustache", toPath(apiPackage()), "configuration.ts"));
    supportingFiles.add(new SupportingFile("sigv4.mustache", toPath(apiPackage()), "sigv4.ts"));
  }

  @Override
  public String getName() {
    return "typescript-client";
  }

  @Override
  public String getHelp() {
    return "Generates TypeScript client models and stubs.";
  }

  @Override
  public CodegenType getTag() {
    return CodegenType.CLIENT;
  }

  @Override
  public void preprocessOpenAPI(OpenAPI openAPI) {
    super.preprocessOpenAPI(openAPI);
    configureSecuritySchemes(openAPI);
  }

  @Override
  public String toOperationId(String operationId) {
    if (StringUtils.isEmpty(operationId)) {
      throw new RuntimeException("Empty method name (operationId) not allowed");
    } else {
      String camelCaseName = toCamelCase(operationId);
      return this.isReservedWord(operationId) ? this.escapeReservedWord(camelCaseName) : camelCaseName;
    }
  }

  @Override
  public Map<String, Object> postProcessOperations(Map<String, Object> operations) {
    Map<String, Object> objects = (Map<String, Object>) operations.get("operations");

    // Add filename information for api imports
    objects.put("apiFilename", getApiFilenameFromClassname(objects.get("classname").toString()));

    List<CodegenOperation> ops = (List<CodegenOperation>) objects.get("operation");
    for (Iterator<CodegenOperation> iterator = ops.iterator(); iterator.hasNext(); ) {
      CodegenOperation operation = iterator.next();
      if (operation.httpMethod.equals("OPTIONS")) {
        iterator.remove();
        continue;
      }
      if (operation.authMethods != null && operation.authMethods.stream()
        .anyMatch(authMethod -> authMethod.name.equalsIgnoreCase(SIGV_4_AUTH))) {
        this.additionalProperties.put("hasSigv4EnabledOperation", "true");
      }
      // Prep a string buffer where we're going to set up our new version of the string.
      StringBuilder pathBuffer = new StringBuilder();
      StringBuilder parameterName = new StringBuilder();
      int insideCurly = 0;

      // Iterate through existing string, one character at a time.
      for (int i = 0; i < operation.path.length(); i++) {
        switch (operation.path.charAt(i)) {
          case '{':
            // We entered curly braces, so track that.
            insideCurly++;

            // Add the more complicated component instead of just the brace.
            pathBuffer.append("${encodeURIComponent(String(");
            break;

          case '}':
            // We exited curly braces, so track that.
            insideCurly--;

            // Add the more complicated component instead of just the brace.
            pathBuffer.append(toVarName(parameterName.toString()));
            pathBuffer.append("))}");
            parameterName.setLength(0);
            break;

          default:
            if (insideCurly > 0) {
              parameterName.append(operation.path.charAt(i));
            } else {
              pathBuffer.append(operation.path.charAt(i));
            }
            break;
        }
      }

      // Overwrite path to TypeScript template string, after applying everything we just did.
      operation.path = pathBuffer.toString();
    }

    // Add additional filename information for model imports in the services
    List<Map<String, Object>> imports = (List<Map<String, Object>>) operations.get("imports");
    for (Map<String, Object> im : imports) {
      im.put("filename", im.get("import"));
      im.put("classname", getModelNameFromModelFilename(im.get("filename").toString()));
    }

    return operations;
  }

  @Override
  public String toApiFilename(String name) {
    return camelize(super.toApiFilename(name), true);
  }

  private String getApiFilenameFromClassname(String classname) {
    return camelize(classname, true);
  }

  private String getModelNameFromModelFilename(String filename) {
    String name = filename.substring((modelPackage() + File.separator).length());
    return camelize(name);
  }

  @Override
  public List<CodegenSecurity> fromSecurity(Map<String, SecurityScheme> securitySchemeMap) {
    List<CodegenSecurity> securityList = super.fromSecurity(securitySchemeMap);

    if (securitySchemeMap != null) {
      securitySchemeMap.keySet().forEach(key -> {
        if (SIGV_4_AUTH.equalsIgnoreCase(key) || hasSigV4Extension(securitySchemeMap, key)) {
          enableSigV4(securityList, key);
        } else if (CUSTOM_SIGNATURE_AUTH.equals(key)) {
          enableCustomSignature(securityList, key);
        }
      });
    }
    return securityList;
  }

  private void configureSecuritySchemes(OpenAPI openAPI) {
    Map<String, SecurityScheme> securitySchemes = openAPI.getComponents().getSecuritySchemes();
    if (securitySchemes == null) {
      securitySchemes = new HashMap<>();
      openAPI.getComponents().setSecuritySchemes(securitySchemes);
    }
    Set<String> schemesNames =
      securitySchemes.keySet().stream().map(String::toLowerCase).collect(Collectors.toSet());

    if (!schemesNames.contains(SIGV_4_AUTH)) {
      SecurityScheme sigv4scheme = new SecurityScheme();
      sigv4scheme.setName("Authorization");
      sigv4scheme.setType(SecurityScheme.Type.APIKEY);
      sigv4scheme.setIn(SecurityScheme.In.HEADER);
      sigv4scheme.setExtensions(
        sigv4scheme.getExtensions() != null ? sigv4scheme.getExtensions() : new HashMap<>());
      sigv4scheme.getExtensions().put(APIGATEWAY_AUTHTYPE, SIGV_4_AUTH_EXTENSION);
      securitySchemes.put(SIGV_4_AUTH, sigv4scheme);
    }
    if (!schemesNames.contains(CUSTOM_SIGNATURE_AUTH)) {
      SecurityScheme customSignatureScheme = new SecurityScheme();
      customSignatureScheme.setType(SecurityScheme.Type.APIKEY);
      customSignatureScheme.setIn(SecurityScheme.In.HEADER);
      securitySchemes.put(CUSTOM_SIGNATURE_AUTH, customSignatureScheme);
    }
  }

  private void enableSigV4(List<CodegenSecurity> securityList, String key) {
    securityList.stream().filter(codegenSecurity -> key.equalsIgnoreCase(codegenSecurity.getName()))
      .forEach(codegenSecurity -> {
        ((TypeScriptCodegenSecurity) codegenSecurity).setSigV4(true);
        codegenSecurity.getVendorExtensions().put(KEY_IN_HEADER, false);
      });
  }

  private void enableCustomSignature(List<CodegenSecurity> securityList, String key) {
    securityList.stream().filter(codegenSecurity -> key.equals(codegenSecurity.getName()))
      .forEach(codegenSecurity -> {
        ((TypeScriptCodegenSecurity) codegenSecurity).setCustomSignature(true);
        codegenSecurity.getVendorExtensions().put(KEY_IN_HEADER, false);
      });
  }

  private boolean hasSigV4Extension(Map<String, SecurityScheme> securitySchemeMap, String key) {
    SecurityScheme scheme = securitySchemeMap.get(key);
    if (scheme.getExtensions() != null) {
      Object authType = scheme.getExtensions().get(APIGATEWAY_AUTHTYPE);
      if (SIGV_4_AUTH_EXTENSION.equalsIgnoreCase(authType.toString())) {
        return true;
      }
    }
    return false;
  }

  private String toCamelCase(String name) {
    if (name.contains(" ")) {
      return CaseUtils.toCamelCase(this.sanitizeName(name), false, '_');
    } else {
      return camelize(this.sanitizeName(name), true);
    }
  }
}
