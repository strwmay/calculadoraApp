import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handlePress = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleEqual = () => {
    try {
      const calcResult = eval(input);
      setResult(input);
      setInput(calcResult.toString());
    } catch (error) {
      setResult("Erro");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.resultText}>{result}</Text>
        <Text style={styles.inputText}>{input}</Text>
      </View>

      {/* botões da calculadora */}
      <View style={styles.buttons}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonFunction} onPress={handleClear}>
            <Text style={styles.buttonText}>AC</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonFunction}
            onPress={() => handlePress("-")}
          >
            <Text style={styles.buttonText}>+/-</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonFunction}
            onPress={() => handlePress("%")}
          >
            <Text style={styles.buttonText}>%</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonOperator}
            onPress={() => handlePress("/")}
          >
            <Text style={styles.buttonText}>÷</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.buttons}>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("7")}
          >
            <Text style={styles.buttonText}>7</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("8")}
          >
            <Text style={styles.buttonText}>8</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("9")}
          >
            <Text style={styles.buttonText}>9</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonOperator}
            onPress={() => handlePress("*")}
          >
            <Text style={styles.buttonText}>×</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.buttons}>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("4")}
          >
            <Text style={styles.buttonText}>4</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("5")}
          >
            <Text style={styles.buttonText}>5</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("6")}
          >
            <Text style={styles.buttonText}>6</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonOperator}
            onPress={() => handlePress("-")}
          >
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.buttons}>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("1")}
          >
            <Text style={styles.buttonText}>1</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("2")}
          >
            <Text style={styles.buttonText}>2</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("3")}
          >
            <Text style={styles.buttonText}>3</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonOperator}
            onPress={() => handlePress("+")}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.buttonsBottom}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonNumber} onPress={handleDelete}>
            <Text style={styles.buttonText}>DEL</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress("0")}
          >
            <Text style={styles.buttonText}>0</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonNumber}
            onPress={() => handlePress(".")}
          >
            <Text style={styles.buttonText}>,</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonOperator} onPress={handleEqual}>
            <Text style={styles.buttonText}>=</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 10,
    backgroundColor: "#000000",
  },
  display: {
    marginBottom: 15,
    padding: 10,
    justifyContent: "center",
    alignItems: "flex-end",
    backgroundColor: "#000000",
  },
  inputText: {
    fontSize: 70,
    color: "#ffffff",
  },
  resultText: {
    fontSize: 24,
    color: "#8D8D93",
  },
  buttons: {
    marginBottom: 1,
  },
  buttonsBottom: {
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 1,
  },
  buttonFunction: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
    paddingVertical: 24,
    borderRadius: 100,
    backgroundColor: "#5C5C5F",
  },
  buttonOperator: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
    paddingVertical: 24,
    borderRadius: 100,
    backgroundColor: "#FF9F0A",
  },
  buttonNumber: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
    paddingVertical: 24,
    borderRadius: 100,
    backgroundColor: "#2A2A2C",
  },
  buttonText: {
    fontSize: 30,
    color: "#ffffff",
  },
});
