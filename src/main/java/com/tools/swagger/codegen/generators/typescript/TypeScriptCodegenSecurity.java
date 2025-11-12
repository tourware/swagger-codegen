package com.tools.swagger.codegen.generators.typescript;

import io.swagger.codegen.v3.CodegenSecurity;

public class TypeScriptCodegenSecurity extends CodegenSecurity {

  private boolean sigV4;
  private boolean customSignature;

  public TypeScriptCodegenSecurity() {
    super();
  }

  public boolean getSigV4() {
    return sigV4;
  }

  public void setSigV4(boolean sigV4) {
    this.sigV4 = sigV4;
  }

  public boolean getCustomSignature() {
    return customSignature;
  }

  public void setCustomSignature(boolean customSignature) {
    this.customSignature = customSignature;
  }
}
