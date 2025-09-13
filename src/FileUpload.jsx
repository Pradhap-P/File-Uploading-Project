import { useEffect, useState } from "react";
import "./File.css";
import {
  xlsx,
  Trash,
  plusSymbol,
  Pdf,
  Png,
  Svg,
  Jpg,
  Jpeg,
  xls,
} from "./A-file icons";
function FileUpload({ maxLength, format }) {
  const [showData, setShowData] = useState(false);
  const [fileName, setFileName] = useState("");
  const [index, setIndex] = useState(null);
  const [value, setValue] = useState([]);
  const [filekey, setFileKey] = useState(Date.now());
  const [isDragging, setIsDragging] = useState(false);
  const [replace, setReplace] = useState(false);
  const [fileIcon, setFileIcon] = useState("");

  const icons = {
    ".xlsx": xlsx,
    ".xls": xls,
    ".png": Png,
    ".pdf": Pdf,
    ".jpg": Jpg,
    ".svg": Svg,
    ".jpeg": Jpeg,
  };

  const handleClick = () => {
    setShowData(true);
  };
  const handleDelete = (i) => {
    const update = [...value];
    update.splice(i, 1);
    setValue(update);
    setReplace(false);
    setFileKey(Date.now());
    setFileName("");
  };

  useEffect(() => {
    const ex = format?.toLowerCase();
    if (icons[ex]) {
      setFileIcon(icons[ex]);
    }
  }, [format]);

  const number = maxLength.slice(0, -2);
  const size = parseInt(number);
  const k = maxLength.lastIndexOf("MB");
  const unitFormat = maxLength.slice(k, maxLength.length);
  const a = maxLength.lastIndexOf("KB");
  const unitFormat1 = maxLength.slice(a, maxLength.length);

  const handleFile = (e) => {
    const fileURL = e.target;
    const file = fileURL.files?.[0];
    if (file) {
      const extention = file.name.split(".").pop().toLowerCase();
      if (extention === "xlsx") {
        setFileIcon(xlsx);
      } else if (extention === "pdf") {
        setFileIcon(Pdf);
      } else if (extention === "png") {
        setFileIcon(Png);
      } else if (extention === "svg") {
        setFileIcon(Svg);
      } else if (extention === "jpeg") {
        setFileIcon(Jpeg);
      } else if (extention === "jpg") {
        setFileIcon(Jpg);
      } else if (extention === "xls") {
        setFileIcon(xls);
      }
    }
    const limit = size * 1024 * 1024;
    const limit2 = size * 1024;
    if (unitFormat == "MB") {
      if (file && file.size > limit) {
        alert(`The file size is very large so upload minimum ${maxLength}`);
        e.target.value = null;
        return;
      }
    }
    if (unitFormat1 == "KB") {
      if (file && file.size > limit2) {
        alert(`The file size is very large so upload minimum ${maxLength}`);
        e.target.value = null;
        return;
      }
    }
    if (file) {
      setFileName(file.name);
      if (index !== null) {
        const update = value.map((el, i) =>
          i === index
            ? {
                name: file.name,
              }
            : el
        );
        setValue(update);
        setIndex(null);
      } else {
        setValue([{ name: file.name }]);
      }
    } else {
      setFileName("");
      setValue([]);
    }
  };
  const handleSubmit = () => {
    const data = [...value];
    if (data.length === 0) {
      alert("There is no file to save");
      return;
    } else {
      setReplace(true);
      setShowData(false);
      setFileName("");
      setFileKey(Date.now());
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };
  const handleDragEnter = () => setIsDragging(true);
  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];
    if (!file) return;

    const extention = file.name.split(".").pop().toLowerCase();
    const FormatFile = "." + extention;
    const limit = size * 1024 * 1024; //MB//
    const limit2 = size * 1024; //KB//

    if (FormatFile !== format.toLowerCase()) {
      alert(`Please select the ${format} foramt file`);
      return;
    }
    if (unitFormat === "MB") {
      if (file && file.size > limit) {
        alert(`The file size is too large.so upload upto ${maxLength}`);
        event.target.value = null;
        return;
      }
    }
    if (unitFormat1 === "KB") {
      if (file && file.size > limit2) {
        alert(`The file size is too large.so upload upto ${maxLength}`);
        event.target.value = null;
        return;
      }
    }
    if (file) {
      setFileName(file.name);
      setValue([{ name: file.name }]);
    }
  };
  return (
    <>
      <div className="main-box">
        <div
          className="box10"
          style={{ display: replace === false ? "flex" : "none" }}
        >
          <img src={fileIcon} className="symbol" alt="image" />
          <h1 className="text">No file selected</h1>
        </div>
        {value.map((el, i) => (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "white",
            }}
          >
            <img src={fileIcon} alt="" className="symbol" />
            <div style={{ backgroundColor: "white" }}>{el.name}</div>
          </div>
        ))}
        <button
          className="ub"
          onClick={handleClick}
          style={{
            backgroundColor: value.length > 0 ? "white" : "#7a23c0",
          }}
          disabled={value.length !== 0}
        >
          Upload
        </button>
        <img
          src={Trash}
          alt=""
          onClick={handleDelete}
          style={{
            width: "24px",
            height: "24px",
            backgroundColor: "white",
            display: value.length > 0 ? "block" : "none",
          }}
        />
      </div>
      <div className="box20" style={{ display: showData ? "block" : "none" }}>
        <div className="data">
          <div className="form">
            <div className="inside-box">
              <div className="text2">
                <span> Upload</span> Security Interest Data
              </div>
              <div className="text-Color">
                Hypothecated loan receivables, assigned or securitised loan
                assets
              </div>
            </div>
            <label
              className="inputContain"
              htmlFor="select"
              onDragOver={handleDragOver}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="center-box">
                <div className="pc">
                  <img src={plusSymbol} className="plus" />
                </div>
                <div className="content">
                  <div className="drag">
                    Drag and drop your document(s) here
                  </div>
                  <div className="drag">or</div>
                  <div className="fileContain">
                    <input
                      type="file"
                      id="select"
                      accept={format}
                      multiple={false}
                      key={filekey}
                      style={{ display: "none" }}
                      onChange={(e) => handleFile(e)}
                    />
                    <label htmlFor="select" className="fileCon">
                      Choose File
                    </label>
                  </div>
                </div>
              </div>
            </label>
            <div className="memory">
              <div className="support">Supported formats : {format}</div>
              <div className="support">Maximum size: {maxLength}</div>
            </div>
            <div style={{ backgroundColor: "white" }}>
              <div
                style={{
                  display: value.length > 0 ? "flex" : "none",
                  alignItems: "center",
                  justifyContent: "space-between",
                  margin: "10px",
                  backgroundColor: "white",
                  padding: "16px 12px",
                  border: "1px solid #E7EAEE",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    backgroundColor: "white",
                  }}
                >
                  <div style={{ backgroundColor: "white" }}>
                    <img
                      src={fileIcon}
                      style={{
                        width: "24px",
                        height: "24px",
                        backgroundColor: "white",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      backgroundColor: "white",
                      fontWeight: 500,
                      color: "#30333B",
                      fontSize: "14px",
                    }}
                  >
                    {value[0]?.name}
                  </div>
                </div>
                <div style={{ backgroundColor: "white" }}>
                  {value.length > 0 && (
                    <img
                      src={Trash}
                      alt=""
                      onClick={handleDelete}
                      style={{
                        width: "24px",
                        height: "24px",
                        backgroundColor: "white",
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
            <hr className="line" />
            <div className="button-Container">
              <div className="bs">
                <button
                  className="back"
                  onClick={() => {
                    setShowData(false);
                    setValue([]); // Clear selected file(s)
                    setFileName(""); // Clear filename
                    setFileKey(Date.now()); // Reset file input
                    setReplace(false); // Reset replace flag
                  }}
                >
                  Back
                </button>
                <button className="save" onClick={handleSubmit}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FileUpload;
