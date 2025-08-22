import React from 'react';
import { Heading, Text } from "@chakra-ui/react";
import { InputForm } from "./components/InputForm";

export default function Homepage() {
  return (
    <>
      {/* Project Title */}
      <Heading as="h3" size="xl" m={'3% 0% 2% 0%'} color="brand.500">
        Link Shortener
      </Heading>

      {/* Tagline */}
      <Text fontSize="lg" color="gray.400" mb="3%">
        Shorten, Share, and Track your links instantly!
      </Text>

      {/* Input Form Component */}
      <InputForm />

      {/* Footer with LinkedIn link */}
      <Text m={'3%'} color="brand.100">
        Made with ❤️ by <a target="_blank" href="https://www.linkedin.com/in/aditya-singh-46bb5a2a3/">Aditya</a>
      </Text>
    </>
  );
}
