const stream = require("stream");
const util = require("util");
const fs = require("fs");
const axios = require("axios");
const { XMLParser } = require("fast-xml-parser");

const jre = require("./jre");

async function installJreIfNotPresent() {
  const preinstalled = await jre.isPreinstalled();
  if (preinstalled) {
    console.log(
      "JRE is already installed on platform, skipping installation\n"
    );
  } else {
    console.log("Installing JRE for openapi-codegen...");
    return jre
      .install()
      .then((dir) => console.log(`JRE installed to ${dir}\n`))
      .catch((e) => {
        console.error(e);
        process.exit(1);
      });
  }
}

const finished = util.promisify(stream.finished);

async function downloadDependency(dependency) {
  const { groupId, artifactId, version, path } = dependency;
  const groupPath = groupId.replace(/\./g, "/");
  const url = `https://search.maven.org/remotecontent?filepath=${groupPath}/${artifactId}/${version}/${artifactId}-${version}.jar`;
  if (!fs.existsSync(path)) {
    const writer = fs.createWriteStream(path);
    console.log(
      `Downloading ${path} from Maven Central for swagger-codegen...`
    );
    return axios({
      method: "get",
      url,
      responseType: "stream",
    }).then((response) => {
      response.data.pipe(writer);
      return finished(writer);
    });
  } else {
    console.log(`${path} is already downloaded`);
  }
}

async function installDependencies() {
  const dir = "npm/lib";
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  const pomXmlFile = fs.readFileSync("pom.xml", "utf8");
  const parser = new XMLParser();
  const dependencies = parser
    .parse(pomXmlFile)
    .project.dependencies.dependency.filter((dependency) => !dependency.scope)
    .map((dependency) => ({
      ...dependency,
      path: `${dir}/${dependency.artifactId}-${dependency.version}.jar`,
    }));
  for (let dependency of dependencies) {
    await downloadDependency(dependency);
  }
  console.log(`Cleaning ${dir}...`);
  fs.readdirSync(dir).forEach((file) => {
    const path = `${dir}/${file}`;
    if (
      file !== "0" &&
      !dependencies.find((dependency) => dependency.path === path)
    ) {
      console.log(`Removing ${path}`);
      fs.rmSync(path);
    }
  });
}

async function install() {
  await installJreIfNotPresent();
  await installDependencies();
}

install();
