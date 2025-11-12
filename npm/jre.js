const jre = require("njre");
const os = require("os");
const fs = require("fs");
const path = require("path");
const child_process = require("child_process");
const retry = require("async-retry");
const domain = require("domain");

function getPlatform() {
  const platform = os.platform();
  switch (platform) {
    case "darwin":
      return {
        name: "macosx",
        executable: ["Contents", "Home", "bin", "java"],
      };
    case "win32":
      return {
        name: "windows",
        executable: ["bin", "javaw.exe"],
      };
    case "linux":
      return {
        name: "linux",
        executable: ["bin", "java"],
      };
    default:
      throw new Error(`Platform not supported: ${platform}`);
  }
}

async function isPreinstalled() {
  const skipPlatformJreCheck = process.env.SKIP_PLATFORM_JRE_CHECK === "true";
  if (skipPlatformJreCheck) {
    return false;
  } else {
    const process = child_process.spawn("java", ["-version"], {
      encoding: "utf8",
    });
    return new Promise((resolve, reject) => {
      let err = "";
      process.stderr.on("data", (data) => {
        err += data;
      });
      process.on("close", (code) => {
        if (code !== 0) {
          reject(`openapi-codegen exited with code: ${code}`);
        } else {
          const installed =
            err.match(/\"1\.8/) || err.match(/\"9/) || err.match(/\"1[\d]+/) || err.match(/\"2[\d]+/);
          resolve(installed);
        }
      });
    });
  }
}

async function execute(classpath = [], classname, args) {
  const platform = getPlatform();
  const preinstalled = await isPreinstalled();
  const jreCommand = preinstalled
    ? "java"
    : path.join(...[getDirectory(), ...platform.executable]);

  const jreArgs = [
    "-cp",
    classpath.join(platform.name === "windows" ? ";" : ":"),
    classname,
    ...args,
  ];
  const options = { encoding: "utf8" };

  console.log(`${jreCommand} ${jreArgs.join(' ')} ${options}`);

  const process = child_process.spawn(jreCommand, jreArgs, options);

  process.stdout.on("data", (data) => printOutput(data, console.log));
  process.stderr.on("data", (data) => printOutput(data, console.error));
  process.on("close", (code) => {
    if (code !== 0) {
      throw new Error(`openapi-codegen exited with code: ${code}`);
    }
  });
}

function printOutput(output, printFn) {
  const outputString = output.toString();
  if (!outputString.includes("WARNING:")) printFn(outputString);
}

function getDirectory() {
  const dir = `${__dirname}/jre`;
  try {
    return fs
      .readdirSync(dir)
      .map((file) => path.join(dir, file))
      .filter((path) => fs.statSync(path).isDirectory())[0];
  } catch (e) {
    console.warn(`JRE installation not found in ${dir}`);
    return null;
  }
}

async function install() {
  let directory = getDirectory();
  if (!directory) {
    console.info("Downloading JRE...");
    directory = await retry(installWithUncaughtExceptionHandler, {
      retries: 10,
      minTimeout: 1000,
      randomize: true,
      onRetry: () => console.warn("Retrying installation..."),
    });
  }
  return directory;
}

function installWithUncaughtExceptionHandler() {
  return new Promise((resolve, reject) => {
    const errorHandlerDomain = domain.create();
    errorHandlerDomain.on("error", (error) => {
      reject(error);
    });
    errorHandlerDomain.run(() => {
      jre
        .install(8)
        .then(resolve)
        .catch((error) => reject(error));
    });
  });
}

module.exports = {
  execute,
  install,
  isPreinstalled,
};
