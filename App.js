import React, { useState, useRef, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  Switch, 
  Pressable, 
  Alert, 
  StyleSheet, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform 
} from "react-native";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [comment, setComment] = useState("");
  const [isAgreed, setIsAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [isPressed, setIsPressed] = useState(false);

  const passwordRef = useRef();

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Имя обязательно";
    }

    if (!email.trim()) {
      newErrors.email = "Email обязателен";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Некорректный email";
    }

    if (!password) {
      newErrors.password = "Пароль обязателен";
    } else if (password.length < 6) {
      newErrors.password = "Пароль должен быть не менее 6 символов";
    }

    if (!isAgreed) {
      newErrors.isAgreed = "Необходимо согласие с условиями";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    validate();
  }, [name, email, password, isAgreed]);

  const handleRegister = () => {
    if (validate()) {
      Alert.alert(
        "Успешная регистрация!",
        `Добро пожаловать, ${name}!`,
        [{ text: "OK" }]
      );
    } else {
      Alert.alert(
        "Ошибка валидации",
        "Пожалуйста, исправьте ошибки в форме",
        [{ text: "OK" }]
      );
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Форма регистрации</Text>

        <TextInput
          style={styles.input}
          placeholder="Введите имя"
          value={name}
          onChangeText={setName}
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
        {errors.name && <Text style={styles.error}>{errors.name}</Text>}

        <TextInput
          style={styles.input}
          placeholder="Введите email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}

        <TextInput
          ref={passwordRef}
          style={styles.input}
          placeholder="Введите пароль"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          returnKeyType="done"
        />
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

        <TextInput
          style={[styles.input, styles.commentInput]}
          placeholder="Комментарий (максимум 200 символов)"
          value={comment}
          onChangeText={setComment}
          multiline={true}
          numberOfLines={4}
          maxLength={200}
        />
        <Text style={styles.counter}>
          {comment.length}/200 символов
        </Text>

        <View style={styles.switchContainer}>
          <Switch
            value={isAgreed}
            onValueChange={setIsAgreed}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isAgreed ? "#f5dd4b" : "#f4f3f4"}
          />
          <Text style={styles.switchLabel}>
            Согласен с условиями использования
          </Text>
        </View>
        {errors.isAgreed && <Text style={styles.error}>{errors.isAgreed}</Text>}

        {/* Кнопка регистрации */}
        <Pressable
          style={[styles.button, isPressed && styles.buttonPressed]}
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>Зарегистрироваться</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
    fontSize: 16,
  },
  commentInput: {
    height: 100,
    textAlignVertical: "top",
  },
  error: {
    color: "red",
    fontSize: 14,
    marginBottom: 10,
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  switchLabel: {
    marginLeft: 10,
    fontSize: 16,
  },
  counter: {
    textAlign: "right",
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#00f7ffff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonPressed: {
    backgroundColor: "#3cb300ff",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default App;
