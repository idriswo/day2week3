import { Box, Image, Text, Flex, Button } from '@chakra-ui/react'
import { FaRegUser } from 'react-icons/fa'
import { BsRocketTakeoff } from 'react-icons/bs'

import img1 from '../../assets/images/Highlighted NFT.png'
import img2 from '../../assets/images/Primary Photo Placeholder.png'
import img10 from '../../assets/images/Secondary Photo Placeholder (1).png'
import img11 from '../../assets/images/Secondary Photo Placeholder.png'
import img13 from '../../assets/images/Avatar.png'
import img20 from '../../assets/images/Avatar (1).png'
import img21 from '../../assets/images/Asset 12 2.png'

import img30 from '../../assets/images/Icon (6).png'
import img31 from '../../assets/images/Photo.png'

import img50 from '../../assets/imgesFooter/Photo & Icon.png'
import img51 from '../../assets/imgesFooter/Category Icon.png'

import img60 from '../../assets/imgesFooter/a6f43f9350c73503d13e1fe1a0e3277804ef1192.png'


export default function Section() {
    return (
        <>
            <Box bg="#2B2B2B" py={{ base: "30px", md: "60px" }}>
                <Flex
                    maxW="1300px"
                    mx="auto"
                    px={{ base: "20px", md: "40px" }}
                    direction={{ base: "column-reverse", md: "row" }}
                    align="center"
                    gap="40px"
                >
                    <Flex flex="1" direction="column" gap="20px" color="white">
                        <Text fontWeight="bold" fontSize={{ base: "28px", md: "60px" }}>
                            Discover digital art & Collect NFTs
                        </Text>

                        <Text fontSize={{ base: "16px", md: "20px" }}>
                            NFT marketplace UI created with Anima for Figma.
                        </Text>

                        <Button
                            bg="#A259FF"
                            h={{ base: "50px", md: "60px" }}
                            w={{ base: "100%", md: "fit-content" }}
                        >
                            <Flex align="center" gap="10px">
                                <FaRegUser />
                                <Text>Sign Up</Text>
                            </Flex>
                        </Button>

                        <Flex gap="20px" wrap="wrap">
                            {["240k+", "100k+", "240k+"].map((n, i) => (
                                <Box key={i}>
                                    <Text fontWeight="bold">{n}</Text>
                                    <Text fontSize="14px">Total Sale</Text>
                                </Box>
                            ))}
                        </Flex>
                    </Flex>

                    <Box flex="1">
                        <Image w="100%" borderRadius="20px" src={img1} />
                    </Box>
                </Flex>
            </Box>

            <Box bg="#2B2B2B" py="60px">
                <Box maxW="1300px" mx="auto" px={{ base: "20px", md: "40px" }}>
                    <Text color="white" fontSize="30px" fontWeight="bold">
                        Trending Collection
                    </Text>

                    <Flex mt="40px" gap="30px" wrap="wrap" justify="center">
                        {[1, 2, 3].map((_, i) => (
                            <Box
                                key={i}
                                w={{ base: "100%", sm: "300px", md: "330px" }}
                                color="white"
                            >
                                <Image w="100%" borderRadius="20px" src={img2} />

                                <Flex gap="10px" mt="10px">
                                    <Image w="30%" src={img10} />
                                    <Image w="30%" src={img11} />
                                    <Box flex="1" bg="#A259FF" display="flex" alignItems="center" justifyContent="center">
                                        1025+
                                    </Box>
                                </Flex>

                                <Text mt="10px" fontWeight="bold">
                                    DSGN Animals
                                </Text>

                                <Flex gap="10px" align="center">
                                    <Image boxSize="24px" src={img13} />
                                    <Text>MrFox</Text>
                                </Flex>
                            </Box>
                        ))}
                    </Flex>
                </Box>
            </Box>

            <Box bg="#2B2B2B" py="60px">
                <Box maxW="1100px" mx="auto" px={{ base: "20px", md: "40px" }}>
                    <Flex
                        direction={{ base: "column", md: "row" }}
                        justify="space-between"
                        gap="20px"
                        mb="40px"
                    >
                        <Box color="white">
                            <Text fontSize="30px" fontWeight="bold">
                                Top Creators
                            </Text>
                            <Text color="#858584">
                                Checkout Top Rated Creators
                            </Text>
                        </Box>

                        <Button
                            border="2px solid #A259FF"
                            w={{ base: "100%", md: "auto" }}
                        >
                            <Flex align="center" gap="10px">
                                <BsRocketTakeoff />
                                View Rankings
                            </Flex>
                        </Button>
                    </Flex>

                    <Flex wrap="wrap" gap="20px">
                        {[img20, img21, img20, img21, img20, img21].map((img, i) => (
                            <Box
                                key={i}
                                w={{ base: "100%", md: "48%" }}
                                bg="#3B3B3B"
                                p="20px"
                                borderRadius="20px"
                                color="white"
                            >
                                <Flex align="center" gap="15px">
                                    <Image boxSize="50px" borderRadius="full" src={img} />
                                    <Box>
                                        <Text fontWeight="bold">Creator {i + 1}</Text>
                                        <Text fontSize="14px">Total Sales: 30 ETH</Text>
                                    </Box>
                                </Flex>
                            </Box>
                        ))}
                    </Flex>
                </Box>
            </Box>

            <Box bg="#2B2B2B" py={{ base: "40px", md: "80px" }}>
                <Box maxW="1100px" mx="auto" px={{ base: "20px", md: "40px" }}>

                    <Text color="white" fontSize={{ base: "28px", md: "38px" }} fontWeight="bold" mb="40px">
                        Browse Categories
                    </Text>

                    <Flex wrap="wrap" gap="20px" justify={{ base: "center", md: "space-between" }}>


                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", sm: "48%", md: "23%" }}>
                            <Box h="200px" bg="gray.500" borderTopRadius="20px" >
                                <Image h="100%" w="100%" borderTopRadius="20px" src={img50} alt="Art" />
                            </Box>
                            <Box p="15px"><Text color="white">Art</Text></Box>
                        </Box>


                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", sm: "48%", md: "23%" }}>
                            <Box h="200px" bg="gray.500" borderTopRadius="20px" >
                                <Image h="100%" w="100%" borderTopRadius="20px" src={img51} alt="Collectibles" />
                            </Box>
                            <Box p="15px"><Text color="white">Collectibles</Text></Box>
                        </Box>

                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", sm: "48%", md: "23%" }}>
                            <Box h="200px" bg="gray.500" borderTopRadius="20px" >
                                <Image h="100%" w="100%" borderTopRadius="20px" src={img50} alt="Music" />
                            </Box>
                            <Box p="15px"><Text color="white">Music</Text></Box>
                        </Box>


                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", sm: "48%", md: "23%" }}>
                            <Box h="200px" bg="gray.500" borderTopRadius="20px" >
                                <Image h="100%" w="100%" borderTopRadius="20px" src={img50} alt="Photography" />
                            </Box>
                            <Box p="15px"><Text color="white">Photography</Text></Box>
                        </Box>


                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", sm: "48%", md: "23%" }}>
                            <Box h="200px" bg="gray.500" borderTopRadius="20px" >
                                <Image h="100%" w="100%" borderTopRadius="20px" src={img50} alt="Photography" />
                            </Box>
                            <Box p="15px"><Text color="white">Video</Text></Box>
                        </Box>

                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", sm: "48%", md: "23%" }}>
                            <Box h="200px" bg="gray.500" borderTopRadius="20px" >
                                <Image h="100%" w="100%" borderTopRadius="20px" src={img50} alt="Photography" />
                            </Box>                            <Box p="15px"><Text color="white">Utility</Text></Box>
                        </Box>


                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", sm: "48%", md: "23%" }}>
                            <Box h="200px" bg="gray.500" borderTopRadius="20px" >
                                <Image h="100%" w="100%" borderTopRadius="20px" src={img50} alt="Photography" />
                            </Box>
                            <Box p="15px"><Text color="white">Sport</Text></Box>
                        </Box>


                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", sm: "48%", md: "23%" }}>
                            <Box h="200px" bg="gray.500" borderTopRadius="20px" >
                                <Image h="100%" w="100%" borderTopRadius="20px" src={img50} alt="Photography" />
                            </Box>
                            <Box p="15px"><Text color="white">Virtual Worlds</Text></Box>
                        </Box>

                    </Flex>
                </Box>
            </Box>

            <Box bg="#2B2B2B" py={{ base: "40px", md: "80px" }}>
                <Box maxW="1100px" mx="auto" px={{ base: "20px", md: "40px" }}>

                    <Flex
                        justify="space-between"
                        align={{ base: "start", md: "center" }}
                        direction={{ base: "column", md: "row" }}
                        gap="20px"
                        mb="40px"
                    >
                        <Box color="white">
                            <Text fontSize={{ base: "26px", md: "38px" }} fontWeight="bold">
                                Discover More NFTs
                            </Text>
                            <Text color="#858584">Explore New Trending NFTs</Text>
                        </Box>

                        <Button
                            border="1px solid #A259FF"
                            color="white"
                            w={{ base: "100%", md: "auto" }}
                        >
                            See All
                        </Button>
                    </Flex>

                    <Flex gap="20px" wrap="wrap" justify={{ base: "center", md: "space-between" }}>

                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", md: "32%" }}>
                            <Image src={img1} borderTopRadius="20px" w="100%" />
                            <Box p="15px" color="white">
                                <Text fontWeight="bold">Distant Galaxy</Text>
                                <Text fontSize="14px" color="#858584">MoonDancer</Text>

                                <Flex justify="space-between" mt="10px" fontSize="12px">
                                    <Text>Price 1.63 ETH</Text>
                                    <Text>Highest 0.33 WETH</Text>
                                </Flex>
                            </Box>
                        </Box>

                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", md: "32%" }}>
                            <Image src={img1} borderTopRadius="20px" w="100%" />
                            <Box p="15px" color="white">
                                <Text fontWeight="bold">Life On Edena</Text>
                                <Text fontSize="14px" color="#858584">NebulaKid</Text>

                                <Flex justify="space-between" mt="10px" fontSize="12px">
                                    <Text>Price 1.63 ETH</Text>
                                    <Text>Highest 0.33 WETH</Text>
                                </Flex>
                            </Box>
                        </Box>

                        <Box bg="#3B3B3B" borderRadius="20px" w={{ base: "100%", md: "32%" }}>
                            <Image src={img1} borderTopRadius="20px" w="100%" />
                            <Box p="15px" color="white">
                                <Text fontWeight="bold">AstroFiction</Text>
                                <Text fontSize="14px" color="#858584">SpaceOne</Text>

                                <Flex justify="space-between" mt="10px" fontSize="12px">
                                    <Text>Price 1.63 ETH</Text>
                                    <Text>Highest 0.33 WETH</Text>
                                </Flex>
                            </Box>
                        </Box>

                    </Flex>
                </Box>
            </Box>

            <Box
                bgImage={`url(${img60})`}
                bgSize='cover'
                bgRepeat='no-repeat'
                bgPosition="center"
                h="640px"
                maxW='1560px'
                margin="0 auto"
                bg=' linear-gradient(to top, #9955F2, transparent), url(${img60})'
                py={{ base: "60px", md: "100px" }}
            >
                <Box maxW="1100px" mx="auto" px="20px" color="white">

                    <Flex
                        direction={{ base: "column", md: "row" }}
                        justify="space-between"
                        align={{ base: "start", md: "end" }}
                        gap="30px"
                    >

                        <Box>
                            <Box bg="#3B3B3B" px="15px" py="5px" borderRadius="20px" w="fit-content" mt="300px">
                                Shroomie
                            </Box>

                            <Text fontSize={{ base: "30px", md: "50px" }} fontWeight="bold">
                                Magic Mashrooms
                            </Text>

                            <Button mt="20px" bg="white" color="black">
                                See NFT
                            </Button>
                        </Box>

                        <Box bg="rgba(0,0,0,0.6)" p="20px" borderRadius="20px">
                            <Text fontSize="12px">Auction ends in:</Text>
                            <Text fontSize="24px" fontWeight="bold">
                                59 : 59 : 59
                            </Text>
                        </Box>

                    </Flex>

                </Box>
            </Box>

            <Box bg="#2B2B2B" py={{ base: "40px", md: "80px" }}>
                <Box maxW="1100px" mx="auto" px={{ base: "20px", md: "40px" }}>

                    <Box color="white" mb="50px">
                        <Text fontSize={{ base: "28px", md: "38px" }} fontWeight="bold">
                            How It Works
                        </Text>
                        <Text color="#858584" fontSize={{ base: "14px", md: "16px" }}>
                            Find Out How To Get Started
                        </Text>
                    </Box>

                    <Flex
                        gap="30px"
                        direction={{ base: "column", md: "row" }}
                    >
                        {[1, 2, 3].map((_, i) => (
                            <Box
                                key={i}
                                bg="#3B3B3B"
                                p="25px"
                                borderRadius="20px"
                                textAlign="center"
                                w={{ base: "100%", md: "33%" }}
                            >
                                <Image
                                    mx="auto"
                                    mb="20px"
                                    boxSize={{ base: "120px", md: "150px" }}
                                    src={img30}
                                />

                                <Text color="white" fontWeight="bold" mb="10px">
                                    {i === 0 && "Setup Your Wallet"}
                                    {i === 1 && "Create Collection"}
                                    {i === 2 && "Start Earning"}
                                </Text>

                                <Text color="#858584" fontSize="14px">
                                    {i === 0 &&
                                        "Upload your work and setup your collection. Add a description, social links and floor price."}
                                    {i === 1 &&
                                        "Upload your work and setup your collection. Add a description, social links and floor price."}
                                    {i === 2 &&
                                        "Upload your work and setup your collection. Add a description, social links and floor price."}
                                </Text>
                            </Box>
                        ))}
                    </Flex>

                    <Box
                        bg="#3B3B3B"
                        mt="80px"
                        p={{ base: "20px", md: "40px" }}
                        borderRadius="20px"
                    >
                        <Flex
                            align="center"
                            gap="40px"
                            direction={{ base: "column", md: "row" }}
                        >
                            <Image
                                src={img31}
                                borderRadius="20px"
                                w={{ base: "100%", md: "50%" }}
                            />

                            <Box w={{ base: "100%", md: "50%" }} color="white">
                                <Text fontSize={{ base: "24px", md: "32px" }} fontWeight="bold">
                                    Join Our Weekly Digest
                                </Text>

                                <Text color="#858584" mt="10px">
                                    Get Exclusive Promotions & Updates Straight To Your Inbox.
                                </Text>

                                <Flex
                                    mt="20px"
                                    direction={{ base: "column", sm: "row" }}
                                    gap="10px"
                                >
                                    <Box
                                        as="input"
                                        placeholder="Enter your email here"
                                        style={{
                                            padding: "15px",
                                            borderRadius: "10px",
                                            border: "none",
                                            width: "100%",
                                            backgroundColor: "white"
                                        }}
                                    />

                                    <Button
                                        bg="#A259FF"
                                        ml="-100px"
                                        h="55px"
                                        w={{ base: "100%", sm: "auto" }}
                                    >
                                        Subscribe
                                    </Button>
                                </Flex>
                            </Box>
                        </Flex>
                    </Box>
                </Box>
            </Box>

        </>
    )
}