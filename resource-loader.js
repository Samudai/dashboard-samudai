module.exports = function resourceLoader(resources = []) {
  return (config) => {
    const regexArr = [/\.module\.(scss|sass)$/, /\.(scss|sass)$/].map((r) =>
      r.toString()
    );

    for (let rule of config?.module?.rules || []) {
      if (!rule.oneOf) continue;

      for (let index in rule.oneOf) {
        let current = rule.oneOf[index];
        let { test, use: loaders } = current;

        if(!test) continue;

        if(regexArr.includes(test.toString())) {
          console.log(loaders)
          rule.oneOf.splice(index, 1, {
            test,
            use: [...loaders, {
              loader: "sass-resources-loader",
              options: { resources }
            }]
          })
        }
      }
    }
  };
}
