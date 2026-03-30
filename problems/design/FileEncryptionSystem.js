class Directory {
    constructor(name) {
      this.name = name;
      this.directories = new Map();
      this.files = new Map();
    }
  
    addChild(child) {
      if (child instanceof Directory) {
        this.directories.set(child.name, child);
      } else if (child instanceof FileClass) {
        this.files.set(child.name, child);
      }
    }
}
  
class FileClass {
    constructor(name, isEncrypted = true) {
        this.name = name;
        this.isEncrypted = isEncrypted;
    }
}
  
  function getFileCounts(directory) {
    const counts = {
      encryptedCount: 0,
      unencryptedCount: 0,
    };
  
    const dfs = (dir) => {
      for (const file of dir.files.values()) {
        if (file.isEncrypted) {
          counts.encryptedCount++;
        } else {
          counts.unencryptedCount++;
        }
      }
  
      for (const childDir of dir.directories.values()) {
        dfs(childDir);
      }
    };
  
    dfs(directory);
    return counts;
  }
  
  function getMinimumEncryptTime(directory, requestTime, fileEncryptTime) {
    const dfs = (dir) => {
      let totalFiles = 0;
      let unencryptedFiles = 0;
      let costWithoutEncryptingThisDirectory = 0;
  
      for (const file of dir.files.values()) {
        totalFiles++;
  
        if (!file.isEncrypted) {
          unencryptedFiles++;
          costWithoutEncryptingThisDirectory += requestTime + fileEncryptTime;
        }
      }
  
      for (const childDir of dir.directories.values()) {
        const childStats = dfs(childDir);
  
        totalFiles += childStats.totalFiles;
        unencryptedFiles += childStats.unencryptedFiles;
        costWithoutEncryptingThisDirectory += childStats.minEncryptTime;
      }
  
      const costEncryptWholeDirectory =
        requestTime + totalFiles * fileEncryptTime;
  
      const minEncryptTime =
        unencryptedFiles === 0
          ? 0
          : Math.min(costEncryptWholeDirectory, costWithoutEncryptingThisDirectory);
  
      return {
        totalFiles,
        unencryptedFiles,
        minEncryptTime,
      };
    };
  
    return dfs(directory).minEncryptTime;
  }