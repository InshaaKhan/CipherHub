//
//package com.cipherhubb.cipherhubb_backend;
//
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@CrossOrigin(origins = "http://localhost:517")
//public class EncryptionController {
//
//    private String caesarCipherEncrypt(String input) {
//        StringBuilder result = new StringBuilder();
//        int shift = 3;
//        for (char c : input.toCharArray()) {
//            if (Character.isLetter(c)) {
//                char base = Character.isLowerCase(c) ? 'a' : 'A';
//                c = (char) ((c - base + shift) % 26 + base);
//            }
//            result.append(c);
//        }
//        return result.toString();
//    }
//
//    private String caesarCipherDecrypt(String input) {
//        StringBuilder result = new StringBuilder();
//        int shift = 3;
//        for (char c : input.toCharArray()) {
//            if (Character.isLetter(c)) {
//                char base = Character.isLowerCase(c) ? 'a' : 'A';
//                c = (char) ((c - base - shift + 26) % 26 + base);
//            }
//            result.append(c);
//        }
//        return result.toString();
//    }
//
//    @PostMapping("/encrypt")
//    public EncryptionResponse encrypt(@RequestBody EncryptionRequest request) {
//        String encryptedText = caesarCipherEncrypt(request.getText());
//        return new EncryptionResponse(encryptedText);
//    }
//
//    @PostMapping("/decrypt")
//    public EncryptionResponse decrypt(@RequestBody EncryptionRequest request) {
//        String decryptedText = caesarCipherDecrypt(request.getText());
//        return new EncryptionResponse(decryptedText);
//    }
//
//    public static class EncryptionRequest {
//        private String text;
//
//        public String getText() {
//            return text;
//        }
//
//        public void setText(String text) {
//            this.text = text;
//        }
//    }
//
//    public static class EncryptionResponse {
//        private String encryptedText;
//
//        public EncryptionResponse(String encryptedText) {
//            this.encryptedText = encryptedText;
//        }
//
//        public String getEncryptedText() {
//            return encryptedText;
//        }
//
//        public void setEncryptedText(String encryptedText) {
//            this.encryptedText = encryptedText;
//        }
//    }
//}

package com.cipherhubb.cipherhubb_backend;

import org.springframework.web.bind.annotation.*;
import java.util.Base64;

@RestController
@CrossOrigin(origins = "http://localhost:5176")
public class EncryptionController {

    private String caesarCipherEncrypt(String input) {
        StringBuilder result = new StringBuilder();
        int shift = 3;
        for (char c : input.toCharArray()) {
            if (Character.isLetter(c)) {
                char base = Character.isLowerCase(c) ? 'a' : 'A';
                c = (char) ((c - base + shift) % 26 + base);
            }
            result.append(c);
        }
        return result.toString();
    }

    private String base64Encrypt(String input) {
        return Base64.getEncoder().encodeToString(input.getBytes());
    }

    @PostMapping("/encrypt")
    public EncryptionResponse encrypt(@RequestBody EncryptionRequest request) {
        String inputText = request.getText();
        String type = request.getType();

        String encryptedText;

        if ("base64".equalsIgnoreCase(type)) {
            encryptedText = base64Encrypt(inputText);
        } else {
            // Default to Caesar if no or unknown type
            encryptedText = caesarCipherEncrypt(inputText);
        }

        return new EncryptionResponse(encryptedText);
    }

    public static class EncryptionRequest {
        private String text;
        private String type; // <-- Added type here

        public String getText() {
            return text;
        }

        public void setText(String text) {
            this.text = text;
        }

        public String getType() {
            return type;
        }

        public void setType(String type) {
            this.type = type;
        }
    }

    public static class EncryptionResponse {
        private String encryptedText;

        public EncryptionResponse(String encryptedText) {
            this.encryptedText = encryptedText;
        }

        public String getEncryptedText() {
            return encryptedText;
        }

        public void setEncryptedText(String encryptedText) {
            this.encryptedText = encryptedText;
        }
    }
}

