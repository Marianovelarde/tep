import { Box, Modal, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page126_1.png";

export default function Page126() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">
          5.- Pronunciation Exercise: Stress in Compound Nouns
        </h3>
        <p>
          Focus on the stressed syllable in each word, which is indicated in
          bold. Pronounce these jobrelated words, emphasizing the bold part more
          than the other parts of the word.
        </p>
        <ul>
          <li>
            1. <span className="bold">Teach</span>er
          </li>
          <li>
            2. Hos<span className="bold">pi</span>tal
          </li>
          <li>
            3. Restau<span className="bold">rant</span>
          </li>
          <li>
            4. <span className="bold">Off</span>ice
          </li>
          <li>
            5. <span className="bold">Doc</span>tor
          </li>
        </ul>

        <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <ModalExercises />
          <h3 className="blueTitleWBG">
            6.- Reading Activity: Job Descriptions
          </h3>
        </Box>

        <p>• Read about a day in the life of a doctor.</p>

        <p
          style={{
            marginTop: "20px",
            backgroundColor: "#D9E8FF",
            padding: "20px",
            borderRadius: "20px",
            fontWeight: "semibold",
          }}
        >
          Dr. Lee is a doctor. She works in a hospital. Every morning, Dr. Lee
          wakes up at 6 AM. She eats breakfast and drinks coffee. Then, she goes
          to the hospital. She sees many patients every day. She helps them feel
          better. Dr. Lee works hard. She loves her job because she likes to
          help people. In the evening, Dr. Lee goes home. She has dinner with
          her family. Then, she reads a book or watches TV. Dr. Lee goes to bed
          at 10 PM. She needs to rest for the next day.
        </p>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginTop: "40px",
          }}
        >
          <Box>
            <img
              src={imagen1}
              alt=""
              style={{ width: "100%", objectFit: "cover", height: "250px" }}
            />
          </Box>
          <Box sx={{ position: "relative" }}>
            <Box sx={{ position: "absolute", top: 40, left: 30 }}>
              <p>
                <span className="bold">1.</span>What is Dr. Lee's job?
              </p>
              <p>
                <span className="bold">2.</span>Where does Dr. Lee work?
              </p>
              <p>
                <span className="bold">3.</span>What time does Dr. Lee wake up
                every morning?
              </p>
              <p>
                <span className="bold">4.</span>What does Dr. Lee do after
                having breakfast?
              </p>
              <p>
                <span className="bold">5.</span>What does Dr. Lee like about her
                job?
              </p>
              <p>
                <span className="bold">6.</span>How does Dr. Lee spend her
                evening?
              </p>
              <p>
                <span className="bold">7.</span>What time does Dr. Lee go to
                bed?
              </p>
            </Box>

            <svg
              style={{ position: "absolute", top: 0 }}
              width="287"
              height="254"
              viewBox="0 0 287 254"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.2291 233.005C9.69808 223.71 10.971 149.599 11.3395 143.212C12.0095 132.083 14.0195 21.2331 13.5505 20.411C11.5071 16.5537 10.3346 22.308 9.66458 39.7608L9.26263 50.0047C8.72664 21.6125 8.92757 22.3713 7.45361 20.9169C4.0702 17.6287 4.77368 23.636 4.77368 36.4093C4.77368 59.6164 4.1707 97.9997 3.60121 112.607C3.33322 119.942 1.25631 211 1.02182 214.541C0.552828 221.939 0.787355 223.141 2.56281 222.825C3.40029 222.698 3.60121 222.382 3.60121 221.054C3.60121 218.651 4.87425 208.407 5.17574 208.407C5.30973 208.407 5.44366 214.604 5.44366 222.255C5.44366 227.188 5.44373 230.539 5.51073 232.816C5.74522 238.57 7.92263 240.72 9.2291 233.005Z"
                fill="#FFDA7B"
              />
              <path
                d="M286.406 203.918C285.803 187.16 285.803 12.1906 286.406 11.3053C287.813 9.2186 284.128 4.91867 280.912 4.85544C276.691 4.7922 229.189 1.06137 203.361 0.0496151C200.145 -0.0768539 189.292 0.0496112 179.242 0.302549C153.917 0.934894 156.597 1.56724 139.378 2.83193C114.991 4.60249 103.969 6.05689 64.34 12.6965C47.356 15.5421 24.3086 20.3479 14.1585 23.0037C7.0232 24.9007 9.77019 27.7463 14.1251 28.3786C29.4678 30.4654 114.321 30.5286 133.817 28.1257C136.598 27.8095 167.718 24.964 172.274 24.3316C182.324 22.814 191.302 22.0552 208.721 21.1699C221.752 20.4743 272.772 15.6685 275.485 15.0994C281.582 13.8347 281.08 11.1789 279.606 36.283C278.366 57.9091 277.528 80.1677 277.227 98.4424C276.289 83.0765 275.116 72.6428 274.848 30.1492C274.848 29.2007 274.446 28.3787 273.944 28.2522C272.436 27.936 272.236 57.7827 273.508 91.2337C273.776 98.063 274.145 108.939 274.346 115.389C275.351 148.145 278.165 195.571 280.108 216.059C280.209 217.323 280.041 218.588 279.606 219.536C279.17 220.485 278.533 221.054 277.863 221.117C266.172 221.37 236.726 220.864 231.802 220.169C208.587 216.944 198.772 216.375 163.966 216.311C123.533 216.248 107.922 217.45 67.9914 223.52C47.5235 226.619 38.8137 228.389 23.7726 232.373C15.934 234.46 8.0952 236.42 6.38675 236.799C1.16089 237.874 0.624869 238.696 2.66831 242.554C3.97478 245.02 4.44377 245.02 19.0159 241.605C37.1053 237.369 42.9341 236.673 75.0598 234.966C81.5921 234.586 88.8279 234.017 91.1393 233.701C95.6282 233.005 127.72 231.108 132.176 231.298C135.157 231.425 134.688 231.488 126.313 232.436C116.498 233.574 99.0786 236.167 91.9768 237.495C64.273 242.87 48.0595 245.083 46.753 243.755C44.3076 241.289 31.5779 247.36 32.5159 250.585C34.4588 257.161 35.8323 252.608 54.7928 250.395C62.4641 249.51 67.8239 248.624 90.8043 244.388C111.205 240.657 138.675 237.369 157.133 236.483C179.61 235.408 227.247 230.476 264.866 231.551C285.267 232.12 284.229 231.93 280.678 225.291L282.989 225.607C287.243 226.113 287.176 226.366 286.406 203.918ZM148.892 22.0552C144.537 22.3081 136.966 22.8773 132.075 23.3831C122.595 24.3316 77.137 25.5331 40.422 24.8375C68.1258 21.2964 97.2362 19.0832 142.192 20.3479C158.473 20.7905 160.784 21.3596 148.892 22.0552ZM269.355 10.4201C266.641 11.1156 257.094 10.673 247.48 11.9377C236.827 13.3921 225.638 13.0759 214.919 14.6568C197.599 17.1862 113.651 14.3406 90.3018 15.9215L74.5573 16.9964C55.7978 18.2611 115.292 10.7995 119.111 10.4201C132.812 9.09214 167.584 6.4363 168.69 6.37306C172.81 5.93042 226.375 6.56276 237.028 7.1951C243.091 7.57451 264.966 9.78772 267.177 9.85096C270.527 9.97742 270.896 10.0407 269.355 10.4201Z"
                fill="#FFDA7B"
              />
            </svg>
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">64</p>
      </Box>
    </Stack>
  );
}
