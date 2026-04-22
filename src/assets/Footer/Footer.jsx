import {
  Box,
  Container,
  Text,
  Input,
  Button,
  Flex,
  VStack,
  HStack,
  Link,
  Icon,
} from "@chakra-ui/react";
import { FaDiscord, FaYoutube, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <Box bg="#3B3B3B" color="#CCCCCC" py={{ base: "40px", md: "60px" }}>
      <Container maxW="1200px">
        
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "flex-start", md: "flex-start" }}
          gap={{ base: "40px", md: "0" }}
        >
          
          {/* LEFT */}
          <VStack align="flex-start" spacing="20px">
            <Text color="white" fontWeight="bold" fontSize="18px">
              NFT Marketplace
            </Text>

            <Text fontSize="14px" maxW="250px">
              NFT marketplace UI created with Anima for Figma.
            </Text>

            <Text fontSize="14px">Join our community</Text>

            <HStack spacing="12px">
              <Icon as={FaDiscord} boxSize="20px" />
              <Icon as={FaYoutube} boxSize="20px" />
              <Icon as={FaTwitter} boxSize="20px" />
              <Icon as={FaInstagram} boxSize="20px" />
            </HStack>
          </VStack>

          <VStack align="flex-start" spacing="20px">
            <Text color="white" fontWeight="bold" fontSize="18px">
              Explore
            </Text>

            <VStack align="flex-start" color="white" spacing="10px" fontSize="14px">
              <Link color='white'>Marketplace</Link>
              <Link color='white'>Rankings</Link>
              <Link color='white'>Connect a wallet</Link>
            </VStack>
          </VStack>

          <VStack align="flex-start" spacing="20px" maxW="350px" w="100%">
            <Text color="white" fontWeight="bold" fontSize="18px">
              Join Our Weekly Digest
            </Text>

            <Text fontSize="14px">
              Get exclusive promotions & updates straight to your inbox.
            </Text>

            <Flex
              direction={{ base: "column", sm: "row" }}
              w="100%"
              gap={{ base: "10px", sm: "0" }}
            >
              <Input
                placeholder="Enter your email here"
                bg="#FFFFFF"
                color="#2B2B2B"
                borderRadius={{ base: "10px", sm: "10px 0 0 10px" }}
                h="46px"
              />
              <Button
                bg="#A259FF"
                color="white"
                borderRadius={{ base: "10px", sm: "0 10px 10px 0" }}
                h="46px"
                px="24px"
                w={{ base: "100%", sm: "auto" }}
              >
                Subscribe
              </Button>
            </Flex>
          </VStack>
        </Flex>

        {/* LINE */}
        <Box borderTop="1px solid #3B3B3B" mt="40px" pt="20px">
          <Text fontSize="12px">
            © NFT Market. Use this template freely.
          </Text>
        </Box>

      </Container>
    </Box>
  );
}