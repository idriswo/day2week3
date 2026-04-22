import img1 from '../../assets/images/Storefront.png'
import './Header.css'
import { Box, Flex, Image, Text, Button, IconButton } from "@chakra-ui/react";
import { FaRegUser, FaBars } from "react-icons/fa"; //


export default function Header() {
    return (
        <>
            <Box maxW="1560px" bg="#2B2B2B" margin="0 auto">
                <Flex
                    maxW="1450px"
                    margin="0 auto"
                    justify="space-between"
                    align="center"
                    px={{ base: "20px", md: "30px", lg: "50px" }} 
                    py={{ base: "15px", md: "20px" }}
                >
                    <Flex align="center" gap="12px">
                        <Image
                            boxSize={{ base: "24px", md: "32px" }}
                            src={img1}
                            alt="Storefront"
                        />
                        <Text
                            fontFamily="mono"
                            fontWeight="bold"
                            fontSize={{ base: "18px", md: "22px" }}
                            color="white"
                        >
                            NFT Marketplace
                        </Text>
                    </Flex>

                    <Flex
                        align="center"
                        gap={{ md: "20px", lg: "50px" }}
                        display={{ base: "none", md: "flex" }}
                    >
                        <Text color="white" fontWeight="600" cursor="pointer">Marketplace</Text>
                        <Text color="white" fontWeight="600" cursor="pointer">Rankings</Text>
                        <Text color="white" fontWeight="600" cursor="pointer">Connect a wallet</Text>

                        <Button
                            bg="#A259FF"
                            _hover={{ bg: "#9347FF" }}
                            px="30px"
                            h="60px"
                            rounded="20px"
                        >
                            <Flex gap="12px" align="center">
                                <FaRegUser color="white" />
                                <Text color="white" fontWeight="600">Sign Up</Text>
                            </Flex>
                        </Button>
                    </Flex>

                    <Box display={{ base: "block", md: "none" }}>
                        <IconButton
                            aria-label="Open Menu"
                            icon={<FaBars />}
                            variant="ghost"
                            color="white"
                            fontSize="24px"
                            _hover={{ bg: "transparent" }}
                            _active={{ bg: "transparent" }}
                        />
                    </Box>
                </Flex>
            </Box>
        </>
    )
}
