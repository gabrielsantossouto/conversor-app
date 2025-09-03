import { Text, View } from "react-native";
import { styles } from "./styles";



export function ResultCard({
    result,
    exchangeRate,
    fromCurrency,
    toCurrency,
    currencies


}) {
    if (!result) return null;

    const toSymbol = currencies.find(currency => currency.code === toCurrency).symbol

    return (
        <View style={styles.container}>

            <Text style={styles.label}>
                Resultado:
            </Text>

            <Text style={styles.amount}>
                {toSymbol} {result}
            </Text>

            <Text style={styles.rate}>
                Taxa de Câmbio 1:{fromCurrency} = {exchangeRate} {toCurrency}
            </Text>
        </View>
    )

}